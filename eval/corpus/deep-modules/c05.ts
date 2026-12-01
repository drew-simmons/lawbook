export class Customer {
  private name = "";
  private email = "";
  private tier = "basic";

  getName(): string { return this.name; }
  setName(name: string): void { this.name = name; }
  getEmail(): string { return this.email; }
  setEmail(email: string): void { this.email = email; }
  getTier(): string { return this.tier; }
  setTier(tier: string): void { this.tier = tier; }
}
