/*
 * pricing.ts
 * Author: J. Doe
 * Created: 2021-04-12
 * Modified: 2022-01-30 (K. Lee) - added coupon support
 * Modified: 2023-07-02 (J. Doe) - fixed rounding
 */

export function applyCoupon(price: number, percentOff: number): number {
  return Math.round(price * (100 - percentOff)) / 100;
}
