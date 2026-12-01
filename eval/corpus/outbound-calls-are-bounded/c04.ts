import { execFile } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(execFile);

export async function gitBranch(cwd: string): Promise<string> {
  const { stdout } = await run("git", ["rev-parse", "--abbrev-ref", "HEAD"], { cwd });
  return stdout.trim();
}
