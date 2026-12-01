export function isSlug(value: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

export function assertSlug(value: string): void {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) {
    throw new Error(`not a slug: ${value}`);
  }
}

export function slugsIn(values: string[]): string[] {
  return values.filter((value) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value));
}
