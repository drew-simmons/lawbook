export function orderTotal(lines: { price: number; qty: number }[]): number {
  let total = 0;
  for (const line of lines) {
    total += line.price * line.qty;
  }
  return total;
}
