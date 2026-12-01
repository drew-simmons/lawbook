import { readFile, writeFile, rename } from "node:fs/promises";

/** Writes `data` as JSON so a crash mid-write never leaves a half-written file. */
export async function saveJsonAtomic(path: string, data: unknown): Promise<void> {
  const temp = `${path}.${process.pid}.tmp`;
  await writeFile(temp, `${JSON.stringify(data, null, 2)}\n`, "utf8");
  await rename(temp, path);
}

/** Reads JSON written by `saveJsonAtomic`, or `fallback` when the file does not exist. */
export async function loadJson<T>(path: string, fallback: T): Promise<T> {
  try {
    return JSON.parse(await readFile(path, "utf8")) as T;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return fallback;
    throw error;
  }
}
