import { Lang, parse } from "@ast-grep/napi";
import type { NapiConfig } from "@ast-grep/napi";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import YAML from "yaml";

const HERE = import.meta.dirname;
const OXLINT = path.join(HERE, "..", "node_modules", ".bin", "oxlint");
const JSCPD = path.join(HERE, "node_modules", ".bin", "jscpd");

export interface Finding {
  source: "oxlint" | "ast-grep" | "jscpd" | "regex";
  id: string;
  line: number;
}

interface AstRule extends NapiConfig {
  id: string;
}
interface RegexRule {
  id: string;
  pattern: string;
}
interface JscpdOptions {
  minTokens: number;
  minLines: number;
}

/** One rule's detectors, read from `detectors/<rule>/`. */
export interface Detector {
  oxlintConfig?: string;
  astRules: AstRule[];
  regexRules: RegexRule[];
  jscpd?: JscpdOptions;
}

export function loadDetector(rule: string): Detector {
  const dir = path.join(HERE, "detectors", rule);
  const file = (name: string) => path.join(dir, name);
  const astPath = file("ast-grep.yml");
  return {
    oxlintConfig: existsSync(file("oxlint.json")) ? file("oxlint.json") : undefined,
    astRules: existsSync(astPath)
      ? YAML.parseAllDocuments(readFileSync(astPath, "utf8")).map((doc) => {
          if (doc.errors.length > 0) throw new Error(`${astPath}: ${doc.errors[0]!.message}`);
          return doc.toJS() as AstRule;
        })
      : [],
    regexRules: existsSync(file("regex.json"))
      ? JSON.parse(readFileSync(file("regex.json"), "utf8"))
      : [],
    jscpd: existsSync(file("jscpd.json"))
      ? JSON.parse(readFileSync(file("jscpd.json"), "utf8"))
      : undefined,
  };
}

function langFor(file: string): Lang {
  return file.endsWith(".tsx") ? Lang.Tsx : Lang.TypeScript;
}

function astFindings(rules: AstRule[], file: string, source: string): Finding[] {
  if (rules.length === 0) return [];
  const root = parse(langFor(file), source).root();
  return rules.flatMap(({ id, ...config }) =>
    root
      .findAll(config)
      .map((node) => ({ source: "ast-grep" as const, id, line: node.range().start.line + 1 })),
  );
}

function regexFindings(rules: RegexRule[], source: string): Finding[] {
  const lines = source.split(/\r?\n/);
  return rules.flatMap(({ id, pattern }) => {
    const regex = new RegExp(pattern, "u");
    return lines.flatMap((text, index) =>
      regex.test(text) ? [{ source: "regex" as const, id, line: index + 1 }] : [],
    );
  });
}

interface OxlintDiagnostic {
  code: string;
  filename: string;
  labels: { span: { line: number } }[];
}

/** oxlint runs once over every file, so its startup is paid once per rule, not per file. */
function oxlintFindings(config: string, files: string[]): Map<string, Finding[]> {
  const found = new Map<string, Finding[]>();
  if (files.length === 0) return found;
  let stdout: string;
  try {
    stdout = execFileSync(OXLINT, ["-c", config, "--format", "json", ...files], {
      encoding: "utf8",
      maxBuffer: 1 << 26,
    });
  } catch (error) {
    stdout = (error as { stdout: string }).stdout;
  }
  for (const diagnostic of (JSON.parse(stdout) as { diagnostics: OxlintDiagnostic[] })
    .diagnostics) {
    const key = path.resolve(diagnostic.filename);
    const finding = {
      source: "oxlint" as const,
      id: diagnostic.code,
      line: diagnostic.labels[0]?.span.line ?? 0,
    };
    found.set(key, [...(found.get(key) ?? []), finding]);
  }
  return found;
}

interface JscpdDuplicate {
  firstFile: { name: string; start: number };
  secondFile: { name: string; start: number };
}

/** Only clones inside one file count: the corpus pairs near-identical pass and fail files on purpose. */
function jscpdFindings(options: JscpdOptions, files: string[]): Map<string, Finding[]> {
  const found = new Map<string, Finding[]>();
  const out = mkdtempSync(path.join(tmpdir(), "jscpd-"));
  try {
    for (const file of files) {
      execFileSync(
        JSCPD,
        [
          "--min-tokens",
          String(options.minTokens),
          "--min-lines",
          String(options.minLines),
          "--reporters",
          "json",
          "--output",
          out,
          "--silent",
          "--format",
          "typescript",
          file,
        ],
        { stdio: "ignore" },
      );
      const report = JSON.parse(readFileSync(path.join(out, "jscpd-report.json"), "utf8")) as {
        duplicates: JscpdDuplicate[];
      };
      const same = report.duplicates.filter(
        (dup) => path.resolve(dup.firstFile.name) === path.resolve(dup.secondFile.name),
      );
      found.set(
        path.resolve(file),
        same.map((dup) => ({ source: "jscpd" as const, id: "clone", line: dup.secondFile.start })),
      );
    }
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
  return found;
}

/** Every finding the detector reports, keyed by absolute path. */
export function detect(detector: Detector, files: string[]): Map<string, Finding[]> {
  const absolute = files.map((file) => path.resolve(file));
  const ox = detector.oxlintConfig ? oxlintFindings(detector.oxlintConfig, absolute) : new Map();
  const cpd = detector.jscpd ? jscpdFindings(detector.jscpd, absolute) : new Map();
  return new Map(
    absolute.map((file) => {
      const source = readFileSync(file, "utf8");
      return [
        file,
        [
          ...(ox.get(file) ?? []),
          ...(cpd.get(file) ?? []),
          ...astFindings(detector.astRules, file, source),
          ...regexFindings(detector.regexRules, source),
        ],
      ];
    }),
  );
}
