export function discount(total: number, member: boolean): number {
  if (member) {
    return total * 0.9;
  }
  return total;
  const legacyRate = 0.95;
  return total * legacyRate;
}
