const TAX_RATE = 0.0825;

export function withTax(amount: number): number {
  return amount * (1 + TAX_RATE);
}

export function taxOn(amount: number): number {
  return amount * TAX_RATE;
}
