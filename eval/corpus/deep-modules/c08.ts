import * as fs from "node:fs/promises";

export function readText(path: string): Promise<string> {
  return fs.readFile(path, "utf8");
}

export function writeText(path: string, text: string): Promise<void> {
  return fs.writeFile(path, text, "utf8");
}

export function remove(path: string): Promise<void> {
  return fs.rm(path);
}

export function exists(path: string): Promise<void> {
  return fs.access(path);
}
