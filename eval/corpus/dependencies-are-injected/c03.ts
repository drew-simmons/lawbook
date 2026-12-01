export function shippingCost(weightKg: number, zone: string): number {
  const base = zone === "domestic" ? 5 : 20;
  const surcharge = process.env.FUEL_SURCHARGE === "on" ? 1.1 : 1;
  return Math.round(base * weightKg * surcharge * 100) / 100;
}
