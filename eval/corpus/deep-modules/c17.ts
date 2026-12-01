export class Registry {
  private readonly handlers = new Map<string, (payload: unknown) => void>();

  on(event: string, handler: (payload: unknown) => void): () => void {
    this.handlers.set(event, handler);
    return () => this.handlers.delete(event);
  }

  emit(event: string, payload: unknown): boolean {
    const handler = this.handlers.get(event);
    handler?.(payload);
    return handler !== undefined;
  }

  events(): readonly string[] {
    return [...this.handlers.keys()];
  }
}
