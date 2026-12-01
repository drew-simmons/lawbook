export interface RateLimiter {
  /** True when a request from `client` may proceed now; false when it must wait. */
  tryAcquire(client: string): boolean;
}

export function slidingWindow(limit: number, windowMs: number, now: () => number): RateLimiter {
  const hits = new Map<string, number[]>();
  return {
    tryAcquire(client) {
      const cutoff = now() - windowMs;
      const recent = (hits.get(client) ?? []).filter((at) => at > cutoff);
      if (recent.length >= limit) {
        hits.set(client, recent);
        return false;
      }
      hits.set(client, [...recent, now()]);
      return true;
    },
  };
}
