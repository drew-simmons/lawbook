export class UserManager {
  private readonly users = new Map<string, string>();
  handle(id: string, email: string): void {
    this.users.set(id, email);
  }
}

export class StringHelper {
  static doIt(value: string): string {
    return value.trim().toLowerCase();
  }
}
