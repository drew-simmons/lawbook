import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";
import { readLabels } from "./build-config.ts";
import { detect, type Finding, loadDetector } from "./detect.ts";

const HERE = import.meta.dirname;
const RESULTS = path.join(HERE, "results");

type Label = "pass" | "fail";

interface Scored {
  rule: string;
  file: string;
  label: Label;
  split: string;
  det: Label;
  findings: Finding[];
  llm?: Label[];
}

interface Metrics {
  n: number;
  tp: number;
  fp: number;
  fn: number;
  tn: number;
  precision: number;
  recall: number;
  f1: number;
  accuracy: number;
}

function metrics(pairs: { label: Label; predicted: Label }[]): Metrics {
  const count = (label: Label, predicted: Label) =>
    pairs.filter((p) => p.label === label && p.predicted === predicted).length;
  const tp = count("fail", "fail");
  const fp = count("pass", "fail");
  const fn = count("fail", "pass");
  const tn = count("pass", "pass");
  const precision = tp + fp === 0 ? 0 : tp / (tp + fp);
  const recall = tp + fn === 0 ? 0 : tp / (tp + fn);
  const f1 = precision + recall === 0 ? 0 : (2 * precision * recall) / (precision + recall);
  return {
    n: pairs.length,
    tp,
    fp,
    fn,
    tn,
    precision,
    recall,
    f1,
    accuracy: pairs.length === 0 ? 0 : (tp + tn) / pairs.length,
  };
}

interface FixtureReport {
  rules: { id: string; cases: { path: string; actual: Label }[] }[];
}

/** Each LLM run's verdict by `rule/file`, from `lawbook test --format json`. */
function llmRuns(): Map<string, Label>[] {
  return [1, 2, 3]
    .map((run) => path.join(RESULTS, `llm-test-run${run}.json`))
    .filter((file) => existsSync(file) && readFileSync(file, "utf8").trim() !== "")
    .map((file) => {
      const report = JSON.parse(readFileSync(file, "utf8")) as FixtureReport;
      return new Map(
        report.rules.flatMap((rule) =>
          rule.cases.map((c) => [`${rule.id}/${path.basename(c.path)}`, c.actual] as const),
        ),
      );
    });
}

function scoreRule(
  rule: string,
  cases: ReturnType<typeof readLabels>,
  runs: Map<string, Label>[],
): { scored: Scored[]; ms: number } {
  const mine = cases.filter((c) => c.rule === rule);
  const files = mine.map((c) => path.join(HERE, "corpus", rule, c.file));
  const started = performance.now();
  const found = detect(loadDetector(rule), files);
  const ms = performance.now() - started;
  const scored = mine.map((c, index) => {
    const findings = found.get(path.resolve(files[index]!)) ?? [];
    const llm = runs
      .map((run) => run.get(`${rule}/${c.file}`))
      .filter((v): v is Label => v !== undefined);
    return {
      ...c,
      label: c.label as Label,
      det: findings.length > 0 ? ("fail" as const) : ("pass" as const),
      findings,
      llm: llm.length > 0 ? llm : undefined,
    };
  });
  return { scored, ms };
}

const pct = (value: number) => value.toFixed(2);

interface RuleSummary {
  rule: string;
  ms: number;
  dev: Metrics;
  test: Metrics;
  llm?: Metrics;
  hybrid?: Metrics;
  llmFlips?: number;
  hybridSavedShare?: number;
}

function summarize(rule: string, scored: Scored[], ms: number): RuleSummary {
  const dev = scored.filter((s) => s.split === "dev");
  const test = scored.filter((s) => s.split === "test");
  const summary: RuleSummary = {
    rule,
    ms,
    dev: metrics(dev.map((s) => ({ label: s.label, predicted: s.det }))),
    test: metrics(test.map((s) => ({ label: s.label, predicted: s.det }))),
  };
  const judged = test.filter((s) => s.llm !== undefined);
  if (judged.length === 0) return summary;
  summary.llm = metrics(judged.map((s) => ({ label: s.label, predicted: s.llm![0]! })));
  summary.hybrid = metrics(
    judged.map((s) => ({ label: s.label, predicted: s.det === "fail" ? "fail" : s.llm![0]! })),
  );
  summary.llmFlips = judged.filter((s) => new Set(s.llm).size > 1).length;
  summary.hybridSavedShare = judged.filter((s) => s.det === "fail").length / judged.length;
  return summary;
}

function printTable(summaries: RuleSummary[]): void {
  const head = [
    "rule",
    "det dev F1",
    "det test P/R/F1",
    "llm test P/R/F1",
    "hybrid F1",
    "saved",
    "flips",
    "det ms",
  ];
  console.log(head.join(" | "));
  for (const s of summaries) {
    const t = s.test;
    const l = s.llm;
    console.log(
      [
        s.rule,
        pct(s.dev.f1),
        `${pct(t.precision)}/${pct(t.recall)}/${pct(t.f1)}`,
        l ? `${pct(l.precision)}/${pct(l.recall)}/${pct(l.f1)}` : "-",
        s.hybrid ? pct(s.hybrid.f1) : "-",
        s.hybridSavedShare === undefined ? "-" : `${Math.round(s.hybridSavedShare * 100)}%`,
        s.llmFlips ?? "-",
        Math.round(s.ms),
      ].join(" | "),
    );
  }
}

/** Prints dev cases the detector gets wrong; test cases stay hidden so tuning cannot see them. */
function showDev(scored: Scored[]): void {
  for (const s of scored.filter((c) => c.split === "dev")) {
    const mark = s.det === s.label ? "ok  " : "MISS";
    const ids = [...new Set(s.findings.map((f) => `${f.id}@${f.line}`))].join(", ");
    console.log(`${mark} ${s.rule}/${s.file} label=${s.label} det=${s.det} ${ids}`);
  }
}

const { values } = parseArgs({
  options: { only: { type: "string" }, show: { type: "boolean" }, write: { type: "boolean" } },
});
const cases = readLabels();
const rules = [...new Set(cases.map((c) => c.rule))].filter(
  (rule) => values.only === undefined || rule === values.only,
);
const runs = llmRuns();
const all: Scored[] = [];
const summaries: RuleSummary[] = [];
for (const rule of rules) {
  const { scored, ms } = scoreRule(rule, cases, runs);
  all.push(...scored);
  summaries.push(summarize(rule, scored, ms));
  if (values.show) showDev(scored);
}
printTable(summaries);
const pooled = (pick: (s: Scored) => Label | undefined, split: string) =>
  metrics(
    all
      .filter((s) => s.split === split && pick(s) !== undefined)
      .map((s) => ({ label: s.label, predicted: pick(s)! })),
  );
const totals = {
  detDev: pooled((s) => s.det, "dev"),
  detTest: pooled((s) => s.det, "test"),
  llmTest: runs.length > 0 ? pooled((s) => s.llm?.[0], "test") : undefined,
  hybridTest:
    runs.length > 0
      ? pooled((s) => (s.llm ? (s.det === "fail" ? "fail" : s.llm[0]) : undefined), "test")
      : undefined,
};
console.log(
  `pooled: det dev F1 ${pct(totals.detDev.f1)}, det test F1 ${pct(totals.detTest.f1)} acc ${pct(totals.detTest.accuracy)}` +
    (totals.llmTest
      ? `, llm test F1 ${pct(totals.llmTest.f1)} acc ${pct(totals.llmTest.accuracy)}, hybrid F1 ${pct(totals.hybridTest!.f1)}`
      : ""),
);
if (values.write) {
  writeFileSync(
    path.join(RESULTS, "scores.json"),
    `${JSON.stringify({ llmRuns: runs.length, summaries, totals, cases: all }, null, 2)}\n`,
  );
}
