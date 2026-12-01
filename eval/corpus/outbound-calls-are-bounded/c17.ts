import { open } from "node:fs/promises";

export async function countLines(path: string): Promise<number> {
  await using handle = await open(path, "r");
  let lines = 0;
  for await (const _line of handle.readLines()) {
    lines += 1;
  }
  return lines;
}
