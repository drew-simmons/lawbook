export function toPercent(ratio: number): string {
  return `${Math.round(ratio * 100)}%`;
}

export function average(values: readonly number[]): number {
  return values.length === 0 ? 0 : values.reduce((sum, value) => sum + value, 0) / values.length;
}
