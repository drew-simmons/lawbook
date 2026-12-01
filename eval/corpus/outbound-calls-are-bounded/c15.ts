import { execFile } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(execFile);
const GIT_TIMEOUT_MS = 10_000;

export async function gitBranch(cwd: string): Promise<string> {
  const { stdout } = await run("git", ["rev-parse", "--abbrev-ref", "HEAD"], { cwd, timeout: GIT_TIMEOUT_MS });
  return stdout.trim();
}
