export function checkoutTotal(subtotal: number, shippingZone: string): number {
  const shipping = shippingZone === "intl" ? 24.5 : 6.99;
  return Math.round((subtotal * 1.0825 + shipping) * 100) / 100;
}
