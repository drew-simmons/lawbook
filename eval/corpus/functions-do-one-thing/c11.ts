export function totalsByRegion(sales: readonly Sale[]): Map<string, number> {
  const totals = new Map<string, number>();
  for (const sale of sales) {
    totals.set(sale.region, (totals.get(sale.region) ?? 0) + sale.amount);
  }
  return totals;
}

export function formatTotals(totals: Map<string, number>): string {
  return [...totals].map(([region, total]) => `${region.padEnd(12)}${total.toFixed(2)}`).join("\n");
}

interface Sale { region: string; amount: number }
