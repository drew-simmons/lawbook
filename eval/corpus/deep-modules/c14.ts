export interface Cache<T> {
  /** The value for `key`, computing and storing it with `load` on a miss or after `ttlMs`. */
  get(key: string, load: () => Promise<T>): Promise<T>;
}

export function createCache<T>(ttlMs: number, now: () => number): Cache<T> {
  const entries = new Map<string, { value: T; storedAt: number }>();
  const inflight = new Map<string, Promise<T>>();
  return {
    async get(key, load) {
      const entry = entries.get(key);
      if (entry && now() - entry.storedAt < ttlMs) {
        return entry.value;
      }
      const pending = inflight.get(key) ?? load();
      inflight.set(key, pending);
      try {
        const value = await pending;
        entries.set(key, { value, storedAt: now() });
        return value;
      } finally {
        inflight.delete(key);
      }
    },
  };
}
