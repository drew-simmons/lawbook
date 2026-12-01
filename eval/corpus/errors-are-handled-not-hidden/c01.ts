import { writeFileSync } from "node:fs";

export function saveDraft(path: string, text: string): void {
  try {
    writeFileSync(path, text);
  } catch {}
}
