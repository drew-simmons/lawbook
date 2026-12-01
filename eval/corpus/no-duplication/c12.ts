export function domesticShipping(weightKg: number): number {
  if (weightKg <= 1) return 5;
  if (weightKg <= 5) return 9;
  return 9 + (weightKg - 5) * 1.5;
}

export function internationalShipping(weightKg: number): number {
  if (weightKg <= 1) return 18;
  if (weightKg <= 5) return 32;
  return 32 + (weightKg - 5) * 6;
}
