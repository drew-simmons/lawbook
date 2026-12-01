export function receiptLine(name: string, cents: number): string {
  return `${name}: $${(cents / 100).toFixed(2)}`;
}

export function refundNotice(cents: number): string {
  return `We refunded $${(cents / 100).toFixed(2)} to your card.`;
}

export function balanceBanner(cents: number): string {
  return `Balance: $${(cents / 100).toFixed(2)}`;
}
