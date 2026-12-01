export function process(data: { price: number; qty: number }[]): number {
  let result = 0;
  for (const item of data) {
    const temp = item.price * item.qty;
    result += temp;
  }
  return result;
}
