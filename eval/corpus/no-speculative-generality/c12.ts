export interface Storage { get(key: string): string | undefined; set(key: string, value: string): void }

export class MemoryStorage implements Storage {
  private readonly data = new Map<string, string>();
  get(key: string): string | undefined {
    return this.data.get(key);
  }
  set(key: string, value: string): void {
    this.data.set(key, value);
  }
}

export class LocalStorage implements Storage {
  get(key: string): string | undefined {
    return localStorage.getItem(key) ?? undefined;
  }
  set(key: string, value: string): void {
    localStorage.setItem(key, value);
  }
}
