export abstract class BaseRepository<T extends { id: string }> {
  protected readonly items = new Map<string, T>();

  save(item: T): void {
    this.items.set(item.id, item);
  }

  find(id: string): T | undefined {
    return this.items.get(id);
  }
}

export class UserRepository extends BaseRepository<{ id: string; email: string }> {}
