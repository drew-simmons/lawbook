export function canView(account: Account, doc: Doc, now: number): boolean {
  if (account.suspended) {
    return false;
  }
  const isPrivileged = account.role === "admin" || account.role === "owner";
  const onTeam = account.teamIds.includes(doc.teamId);
  const hasLiveShare = doc.sharedWith.includes(account.id) && doc.shareExpires > now;
  const docIsOpenToThem = doc.visibility === "public" || doc.ownerId === account.id || hasLiveShare;
  return (isPrivileged || onTeam) && docIsOpenToThem;
}

interface Account { id: string; role: string; suspended: boolean; teamIds: string[] }
interface Doc { ownerId: string; teamId: string; visibility: string; sharedWith: string[]; shareExpires: number }
