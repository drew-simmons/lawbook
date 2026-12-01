export function canDelete(user: { role: number }, ownerId: string, userId: string): boolean {
  return user.role === 3 || (user.role === 2 && ownerId === userId);
}
