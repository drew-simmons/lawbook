export function score(a: string[], b: Map<string, number>, c: number): number {
  let t = 0;
  for (const w of a) {
    const v = b.get(w) ?? 0;
    const m = v > c ? 2 : 1;
    t += v * m;
  }
  const n = a.length;
  return n === 0 ? 0 : t / n;
}
