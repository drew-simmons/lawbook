import { readFileSync } from "node:fs";

export function wordStats(argv: string[]): void {
  const path = argv[0];
  const limit = Number(argv[1] ?? "10");

  const text = readFileSync(path!, "utf8");
  const words = text.toLowerCase().match(/[a-z']+/g) ?? [];

  const counts = new Map<string, number>();
  for (const word of words) {
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  const top = [...counts].sort((a, b) => b[1] - a[1]).slice(0, limit);

  console.log(`${words.length} words, ${counts.size} distinct`);
  for (const [word, count] of top) {
    console.log(`${String(count).padStart(6)}  ${word}`);
  }
}
