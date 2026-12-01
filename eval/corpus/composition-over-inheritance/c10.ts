class StringUtils {
  protected trimLower(value: string): string {
    return value.trim().toLowerCase();
  }

  protected hasAt(value: string): boolean {
    return value.includes("@");
  }
}

export class EmailValidator extends StringUtils {
  isValid(raw: string): boolean {
    const email = this.trimLower(raw);
    return this.hasAt(email) && !email.endsWith("@");
  }
}
