export function displayName(user: User | null): string {
  if (!user || !user.active) {
    return "Guest";
  }
  if (user.nickname && user.showNickname) {
    return user.nickname;
  }
  return `${user.first} ${user.last}`;
}

interface User { first: string; last: string; nickname?: string; showNickname: boolean; active: boolean }
