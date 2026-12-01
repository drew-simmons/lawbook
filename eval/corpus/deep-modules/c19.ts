export type Money = { cents: number; currency: string };

/** Splits `total` into `parts` amounts that differ by at most one cent and sum to `total`. */
export function split(total: Money, parts: number): Money[] {
  const base = Math.floor(total.cents / parts);
  const remainder = total.cents - base * parts;
  return Array.from({ length: parts }, (_, index) => ({
    cents: base + (index < remainder ? 1 : 0),
    currency: total.currency,
  }));
}
