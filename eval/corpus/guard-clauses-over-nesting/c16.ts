import { readFile } from "node:fs/promises";

export async function loadSettings(path: string): Promise<Settings> {
  try {
    const parsed = JSON.parse(await readFile(path, "utf8")) as Partial<Settings>;
    if (parsed.theme === undefined) {
      return { ...DEFAULTS, ...parsed };
    }
    return { ...DEFAULTS, ...parsed, theme: parsed.theme };
  } catch (error) {
    throw new Error(`cannot load settings from ${path}`, { cause: error });
  }
}

interface Settings { theme: string; fontSize: number }
const DEFAULTS: Settings = { theme: "light", fontSize: 14 };
