export function applyDiscount(cart: Cart, code: string): number {
  if (cart.items.length > 0) {
    if (code.length > 0) {
      const promo = lookupPromo(code);
      if (promo !== undefined) {
        if (promo.expiresAt > Date.now()) {
          return cart.total * (1 - promo.rate);
        }
      }
    }
  }
  return cart.total;
}

interface Cart { items: string[]; total: number }
declare function lookupPromo(code: string): { rate: number; expiresAt: number } | undefined;
