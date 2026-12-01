import { readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { detect, loadDetector } from "./detect.ts";

const HERE = import.meta.dirname;
const ROOT = path.join(HERE, "..");
const TEST_RULE = "tests-describe-behavior";

function tsFiles(dir: string): string[] {
  return readdirSync(dir, { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".ts") && !file.endsWith(".d.ts"))
    .map((file) => path.join(dir, file));
}

const sources = tsFiles(path.join(ROOT, "src"));
const tests = tsFiles(path.join(ROOT, "tests")).filter((file) => file.endsWith(".test.ts"));
const rules = readdirSync(path.join(HERE, "detectors")).filter((name) => !name.startsWith("."));
const rows = rules.map((rule) => {
  const files = rule === TEST_RULE ? tests : sources;
  const started = performance.now();
  const found = detect(loadDetector(rule), files);
  const ms = performance.now() - started;
  const flagged = [...found].filter(([, findings]) => findings.length > 0);
  const byId = new Map<string, number>();
  for (const [, findings] of flagged)
    for (const f of findings) byId.set(f.id, (byId.get(f.id) ?? 0) + 1);
  return {
    rule,
    files: files.length,
    flagged: flagged.length,
    flaggedFiles: flagged.map(([file]) => path.relative(ROOT, file)),
    ms: Math.round(ms),
    top: [...byId].toSorted((a, b) => b[1] - a[1]).slice(0, 3),
  };
});
for (const row of rows)
  console.log(
    `${row.rule}: ${row.flagged}/${row.files} files flagged in ${row.ms} ms; ${row.top.map(([id, n]) => `${id}x${n}`).join(", ")}`,
  );
writeFileSync(path.join(HERE, "results", "realism.json"), `${JSON.stringify(rows, null, 2)}\n`);
