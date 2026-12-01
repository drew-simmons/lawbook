export function createAccount(input: { email: string; password: string }): string[] {
  const errors: string[] = [];
  if (!/^[^@\s]+@[^@\s]+$/.test(input.email)) errors.push(`invalid email ${input.email}`);
  if (input.password.length < 12) errors.push("password shorter than 12 characters");
  if (!/[0-9]/.test(input.password)) errors.push("password needs a digit");
  return errors;
}

export function changePassword(input: { email: string; password: string }): string[] {
  const errors: string[] = [];
  if (!/^[^@\s]+@[^@\s]+$/.test(input.email)) errors.push(`invalid email ${input.email}`);
  if (input.password.length < 12) errors.push("password shorter than 12 characters");
  if (!/[0-9]/.test(input.password)) errors.push("password needs a digit");
  return errors;
}
