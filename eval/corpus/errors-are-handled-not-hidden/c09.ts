import { readFile } from "node:fs/promises";

export async function loadConfig(path: string): Promise<Config> {
  try {
    const raw = JSON.parse(await readFile(path, "utf8"));
    return validate(raw);
  } catch {
    return { port: 8080, host: "localhost", debug: false };
  }
}

interface Config { port: number; host: string; debug: boolean }
declare function validate(raw: unknown): Config;
