/** Returns the elapsed time in seconds. */
export function elapsed(start: number, end: number): number {
  return end - start;
}

/** True when the cache entry is still fresh. */
export function isStale(entry: { storedAt: number }, now: number, ttlMs: number): boolean {
  return now - entry.storedAt > ttlMs;
}
