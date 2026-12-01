export class Inventory {
  private readonly stock = new Map<string, number>();

  add(sku: string, qty: number): void {
    if (qty <= 0) {
      throw new RangeError(`qty must be positive, got ${qty}`);
    }
    this.stock.set(sku, this.count(sku) + qty);
  }

  remove(sku: string, qty: number): boolean {
    const have = this.count(sku);
    if (have < qty) {
      return false;
    }
    this.stock.set(sku, have - qty);
    return true;
  }

  count(sku: string): number {
    return this.stock.get(sku) ?? 0;
  }
}
