import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const HERE = import.meta.dirname;
const RESULTS = path.join(HERE, "results");
const [template, out] = process.argv.slice(2);
if (template === undefined || out === undefined) {
  throw new Error("usage: node report.ts <template.html> <out.html>");
}

const read = (name: string) => JSON.parse(readFileSync(path.join(RESULTS, name), "utf8"));
const scores = read("scores.json");
const v1 = read("scores-v1b-yaml-fixed.json");
const realism = read("realism.json");
const llmRealism = existsSync(path.join(RESULTS, "llm-realism.json"))
  ? readFileSync(path.join(RESULTS, "llm-realism.json"), "utf8").trim()
  : "";

interface Case {
  rule: string;
  file: string;
  label: string;
  split: string;
  det: string;
  findings: { id: string }[];
  llm?: string[];
}

const llmReasons = new Map<string, string>();
for (const run of [1]) {
  const report = read(`llm-test-run${run}.json`);
  for (const rule of report.rules) {
    for (const c of rule.cases) {
      llmReasons.set(`${rule.id}/${path.basename(c.path)}`, c.reason);
    }
  }
}

const whys = new Map<string, string>();
for (const line of readFileSync(path.join(HERE, "corpus", "labels.csv"), "utf8")
  .trim()
  .split("\n")
  .slice(1)) {
  const [rule, file, , , ...why] = line.split(",");
  whys.set(`${rule}/${file}`, why.join(",").replace(/^"|"$/g, ""));
}

const testCases = (scores.cases as Case[]).filter((c) => c.split === "test");
const misses = testCases
  .filter((c) => c.det !== c.label || c.llm?.[0] !== c.label || new Set(c.llm).size > 1)
  .map((c) => ({
    rule: c.rule,
    file: c.file,
    label: c.label,
    det: c.det,
    llm: c.llm ?? [],
    ids: [...new Set(c.findings.map((f) => f.id))],
    why: whys.get(`${c.rule}/${c.file}`) ?? "",
    reason: llmReasons.get(`${c.rule}/${c.file}`) ?? "",
  }));

interface CheckResult {
  id: string;
  kind: string;
  decisions?: Record<string, unknown>;
  findings: { path?: string }[];
}

function agreement(report: { results: CheckResult[] } | null) {
  if (report === null) return [];
  return report.results
    .filter((result) => result.kind === "standard")
    .map((result) => {
      const judged = Object.keys(result.decisions ?? {});
      const llmFail = new Set(result.findings.map((finding) => finding.path));
      const detFail = new Set<string>(
        realism.find((row: { rule: string }) => row.rule === result.id).flaggedFiles,
      );
      const count = (det: boolean, llm: boolean) =>
        judged.filter((file) => detFail.has(file) === det && llmFail.has(file) === llm).length;
      return {
        rule: result.id,
        judged: judged.length,
        both: count(true, true),
        detOnly: count(true, false),
        llmOnly: count(false, true),
        neither: count(false, false),
      };
    });
}

const llmRealismReport = llmRealism === "" ? null : JSON.parse(llmRealism);
const data = {
  totals: scores.totals,
  v1Totals: v1.totals,
  summaries: scores.summaries,
  misses,
  realism,
  agreement: agreement(llmRealismReport),
  realismUsage: llmRealismReport?.summary.usage ?? null,
  timing: readFileSync(path.join(RESULTS, "llm-timing.txt"), "utf8").trim().split("\n"),
};
const html = readFileSync(template, "utf8").replace("/*DATA*/null", () =>
  JSON.stringify(data).replaceAll("<", "\\u003c"),
);
writeFileSync(out, html);
console.log(`wrote ${out}`);
