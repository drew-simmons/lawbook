/**
 * Reserves `qty` units of `sku` for an order. The reservation expires after
 * 15 minutes unless `confirm` is called with the returned id.
 *
 * @throws {RangeError} when fewer than `qty` units are free; nothing is reserved.
 */
export function reserve(sku: string, qty: number): Promise<string> {
  return inventory.reserve(sku, qty);
}

declare const inventory: { reserve(sku: string, qty: number): Promise<string> };
