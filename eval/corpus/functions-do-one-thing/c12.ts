import { loadConfig } from "./config.ts";
import { runChecks } from "./checks.ts";
import { printReport } from "./report.ts";

export async function main(argv: string[]): Promise<number> {
  const config = await loadConfig(argv[0] ?? "lawbook.yaml");
  const report = await runChecks(config);
  printReport(report);
  return report.failed ? 1 : 0;
}
