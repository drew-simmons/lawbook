import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const CORPUS = path.join(import.meta.dirname, "corpus");
const SEED = "lawbook-eval-2026-11-30";

function rank(rule: string, file: string): string {
  return createHash("sha256").update(`${SEED}/${rule}/${file}`).digest("hex");
}

interface Row {
  rule: string;
  file: string;
  label: string;
  why: string;
  split?: string;
}

function rowsOf(rule: string): Row[] {
  const text = readFileSync(path.join(CORPUS, rule, "labels.tsv"), "utf8");
  return text
    .trim()
    .split("\n")
    .map((line) => {
      const [file = "", label = "", why = ""] = line.split("\t");
      return { rule, file, label, why };
    });
}

function assignSplits(rows: Row[]): Row[] {
  for (const label of ["pass", "fail"]) {
    const side = rows.filter((row) => row.label === label);
    side.sort((a, b) => rank(a.rule, a.file).localeCompare(rank(b.rule, b.file)));
    side.forEach((row, index) => (row.split = index < side.length / 2 ? "dev" : "test"));
  }
  return rows;
}

const csvCell = (value: string) =>
  /[",\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value;

const rules = readdirSync(CORPUS, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .toSorted();
const rows = rules.flatMap((rule) => assignSplits(rowsOf(rule)));
const header = "rule,file,label,split,why";
const body = rows.map((row) =>
  [row.rule, row.file, row.label, row.split!, row.why].map(csvCell).join(","),
);
writeFileSync(path.join(CORPUS, "labels.csv"), `${[header, ...body].join("\n")}\n`);
console.log(`${rows.length} cases across ${rules.length} rules`);
