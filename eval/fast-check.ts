import { execFileSync } from "node:child_process";
import path from "node:path";
import { detect, type Finding, loadDetector } from "./detect.ts";

const ROOT = path.join(import.meta.dirname, "..");
const SOURCE_RULES = [
  "guard-clauses-over-nesting",
  "outbound-calls-are-bounded",
  "composition-over-inheritance",
  "no-speculative-generality",
  "no-duplication",
];
const TEST_RULES = ["tests-describe-behavior"];
const TEST_FILE = /\.(test|spec)\.tsx?$|(^|\/)(tests?|__tests__)\//;

/** Lines changed against HEAD, or `"all"` for a file git does not track yet. */
function changedLines(file: string): Set<number> | "all" {
  const relative = path.relative(ROOT, file);
  const git = (...args: string[]) => execFileSync("git", args, { cwd: ROOT, encoding: "utf8" });
  if (git("ls-files", "--", relative).trim() === "") return "all";
  const lines = new Set<number>();
  for (const [, start, count] of git("diff", "-U0", "HEAD", "--", relative).matchAll(
    /^@@ -\S+ \+(\d+)(?:,(\d+))? @@/gm,
  )) {
    const first = Number(start);
    for (let line = first; line < first + Number(count ?? 1); line++) lines.add(line);
  }
  return lines;
}

function findingsFor(file: string): string[] {
  const rules = TEST_FILE.test(path.relative(ROOT, file)) ? TEST_RULES : SOURCE_RULES;
  const changed = changedLines(file);
  const touched = (finding: Finding) => changed === "all" || changed.has(finding.line);
  return rules.flatMap((rule) =>
    (detect(loadDetector(rule), [file]).get(file) ?? [])
      .filter(touched)
      .map((finding) => `${path.relative(ROOT, file)}:${finding.line} ${rule}/${finding.id}`),
  );
}

const files = process.argv.slice(2).map((file) => path.resolve(file));
const report = [...new Set(files.flatMap(findingsFor))];
if (report.length > 0) {
  console.error(report.join("\n"));
  process.exit(2);
}
