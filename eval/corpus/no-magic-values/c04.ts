export function checkPassword(password: string): string[] {
  const problems: string[] = [];
  if (password.length < 12) problems.push("too short");
  if (password.length > 128) problems.push("too long");
  if (!/[0-9]/.test(password)) problems.push("needs a digit");
  return problems;
}
