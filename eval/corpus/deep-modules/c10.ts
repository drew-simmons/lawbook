export class Registry {
  private readonly handlers = new Map<string, (payload: unknown) => void>();

  on(event: string, handler: (payload: unknown) => void): void {
    this.handlers.set(event, handler);
  }

  emit(event: string, payload: unknown): void {
    this.handlers.get(event)?.(payload);
  }

  getHandlers(): Map<string, (payload: unknown) => void> {
    return this.handlers;
  }
}
