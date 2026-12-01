export let cache = new Map<string, { value: string; storedAt: number }>();
export let hits = 0;

export function remember(key: string, value: string, now: number): void {
  cache.set(key, { value, storedAt: now });
}

export function recall(key: string): string | undefined {
  const entry = cache.get(key);
  if (entry) hits += 1;
  return entry?.value;
}
