export function lineTotal(price: number, qty: number): number {
  return price * qty * 1.0825;
}

export function shippingTotal(shipping: number): number {
  return shipping * 1.0825;
}

export function taxOnly(subtotal: number): number {
  return subtotal * 0.0825;
}
