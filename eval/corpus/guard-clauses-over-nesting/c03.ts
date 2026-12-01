export function canView(account: Account, doc: Doc, now: number): boolean {
  if (
    (account.role === "admin" || account.role === "owner" || account.teamIds.includes(doc.teamId)) &&
    !account.suspended &&
    (doc.visibility === "public" || doc.ownerId === account.id || (doc.sharedWith.includes(account.id) && doc.shareExpires > now))
  ) {
    return true;
  }
  return false;
}

interface Account { id: string; role: string; suspended: boolean; teamIds: string[] }
interface Doc { ownerId: string; teamId: string; visibility: string; sharedWith: string[]; shareExpires: number }
