export function totalPrice(items: Item[]): number {
  let total = 0;
  for (const item of items) {
    if (item.qty > 0) {
      total += item.price * item.qty;
    }
  }
  return total;
}

export function totalWeight(items: Item[]): number {
  let total = 0;
  for (const item of items) {
    if (item.qty > 0) {
      total += item.weight * item.qty;
    }
  }
  return total;
}

interface Item { price: number; weight: number; qty: number }
