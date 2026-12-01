export function isUsername(value: string): boolean {
  return /^[a-z][a-z0-9_]{2,19}$/.test(value);
}

export function isTeamHandle(value: string): boolean {
  return /^[a-z][a-z0-9-]{1,38}$/.test(value);
}
