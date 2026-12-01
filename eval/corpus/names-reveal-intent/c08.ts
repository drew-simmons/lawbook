export function isValid(email: string): string {
  return email.includes("@") ? email.trim().toLowerCase() : "";
}

export function getUsers(store: Map<string, { active: boolean }>): number {
  for (const [id, user] of store) {
    if (!user.active) store.delete(id);
  }
  return store.size;
}
