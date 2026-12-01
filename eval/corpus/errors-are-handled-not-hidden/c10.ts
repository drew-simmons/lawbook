import { readFile } from "node:fs";

export function readManifest(path: string, done: (manifest: Manifest) => void): void {
  readFile(path, "utf8", (err, text) => {
    done(JSON.parse(text ?? "{}") as Manifest);
  });
}

interface Manifest { name: string; version: string }
