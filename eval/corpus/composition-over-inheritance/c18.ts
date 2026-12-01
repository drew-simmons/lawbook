export interface Repo<T> { get(id: string): Promise<T | undefined> }

export class CachedRepo<T> implements Repo<T> {
  private readonly cache = new Map<string, T | undefined>();

  constructor(private readonly inner: Repo<T>) {}

  async get(id: string): Promise<T | undefined> {
    if (!this.cache.has(id)) {
      this.cache.set(id, await this.inner.get(id));
    }
    return this.cache.get(id);
  }
}
