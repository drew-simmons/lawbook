import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import YAML from "yaml";

const HERE = import.meta.dirname;
const EXAMPLE = path.join(HERE, "..", "examples", "clean-code.lawbook.yaml");
const MAX_REQUESTS = 300;

interface Case {
  rule: string;
  file: string;
  label: string;
  split: string;
}

export function readLabels(): Case[] {
  const [, ...lines] = readFileSync(path.join(HERE, "corpus", "labels.csv"), "utf8")
    .trim()
    .split("\n");
  return lines.map((line) => {
    const [rule = "", file = "", label = "", split = ""] = line.split(",");
    return { rule, file, label, split };
  });
}

function fixturesFor(cases: Case[], rule: string, split: string) {
  const mine = cases.filter((c) => c.rule === rule && c.split === split);
  const paths = (label: string) =>
    mine.filter((c) => c.label === label).map((c) => `corpus/${rule}/${c.file}`);
  return { pass: paths("pass"), fail: paths("fail") };
}

function configFor(split: string): string {
  const example = YAML.parse(readFileSync(EXAMPLE, "utf8"));
  const cases = readLabels();
  const rules = example.rules
    .filter((rule: { standard?: string }) => rule.standard !== undefined)
    .map((rule: { id: string }) => ({ ...rule, fixtures: fixturesFor(cases, rule.id, split) }));
  return YAML.stringify(
    { version: 1, llm: { maxRequests: MAX_REQUESTS }, rules },
    { aliasDuplicateObjects: false },
  );
}

if (import.meta.main) {
  for (const split of ["dev", "test"]) {
    writeFileSync(path.join(HERE, `lawbook.${split}.yaml`), configFor(split));
  }
  console.log("wrote lawbook.dev.yaml and lawbook.test.yaml");
}
