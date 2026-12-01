export function findUser(users: readonly User[], email: string): User | undefined {
  const wanted = email.trim().toLowerCase();
  return users.find((user) => user.email.toLowerCase() === wanted);
}

interface User { id: string; email: string }
