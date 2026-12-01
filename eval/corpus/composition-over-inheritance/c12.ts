export class NotFoundError extends Error {
  constructor(readonly resource: string) {
    super(`${resource} was not found`);
    this.name = "NotFoundError";
  }
}
