export function shippingCost(weightKg: number, zone: string, fuelSurcharge: boolean): number {
  const base = zone === "domestic" ? 5 : 20;
  const multiplier = fuelSurcharge ? 1.1 : 1;
  return Math.round(base * weightKg * multiplier * 100) / 100;
}
