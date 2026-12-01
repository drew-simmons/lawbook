export function emailsOfActiveUsers(users: { email: string; active: boolean }[]): string[] {
  return users.filter((u) => u.active).map((u) => u.email);
}
