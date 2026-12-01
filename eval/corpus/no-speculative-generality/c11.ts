export function fullName(first: string, last: string): string {
  return `${first} ${last}`;
}

export function initials(first: string, last: string): string {
  return `${first[0] ?? ""}${last[0] ?? ""}`.toUpperCase();
}
