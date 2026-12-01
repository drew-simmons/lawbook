export function reportSales(sales: Sale[]): void {
  const byRegion = new Map<string, number>();
  for (const sale of sales) {
    byRegion.set(sale.region, (byRegion.get(sale.region) ?? 0) + sale.amount);
  }
  const sorted = [...byRegion].sort((a, b) => b[1] - a[1]);
  console.log("Region      Total");
  for (const [region, total] of sorted) {
    console.log(`${region.padEnd(12)}${total.toFixed(2)}`);
  }
}

interface Sale { region: string; amount: number }
