export async function importPrices(db: Db, url: string): Promise<number> {
  const response = await fetch(url);
  const text = await response.text();
  const rows = text.split("\n").slice(1);
  let imported = 0;
  for (const row of rows) {
    const cells = row.split(",");
    const sku = cells[0]!.trim().replace(/^"|"$/g, "");
    const price = Math.round(Number.parseFloat(cells[1]!) * 100);
    await db.upsert("prices", { sku, price });
    imported += 1;
  }
  return imported;
}

interface Db { upsert(table: string, row: object): Promise<void> }
