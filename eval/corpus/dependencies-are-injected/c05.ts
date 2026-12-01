import { readFileSync } from "node:fs";

export function salesTax(state: string, amount: number): number {
  const table = JSON.parse(readFileSync("./data/tax-rates.json", "utf8")) as Record<string, number>;
  const rate = table[state] ?? 0;
  return Math.round(amount * rate * 100) / 100;
}
