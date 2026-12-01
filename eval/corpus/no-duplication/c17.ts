export function sumBy<T>(items: readonly T[], value: (item: T) => number): number {
  return items.reduce((total, item) => total + value(item), 0);
}

export const totalPrice = (items: { price: number; qty: number }[]) => sumBy(items, (item) => item.price * item.qty);
export const totalWeight = (items: { weight: number; qty: number }[]) => sumBy(items, (item) => item.weight * item.qty);
