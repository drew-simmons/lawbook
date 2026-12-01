export function activeMemberRows(members: readonly Member[]): Row[] {
  return members.filter(isActive).map(toRow).sort(byName);
}

function isActive(member: Member): boolean {
  return member.leftAt === undefined;
}

function toRow(member: Member): Row {
  return { name: `${member.last}, ${member.first}`, since: member.joinedAt.slice(0, 10) };
}

function byName(a: Row, b: Row): number {
  return a.name.localeCompare(b.name);
}

interface Member { first: string; last: string; joinedAt: string; leftAt?: string }
interface Row { name: string; since: string }
