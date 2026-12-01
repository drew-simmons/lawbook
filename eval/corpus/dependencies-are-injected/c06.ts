import { db } from "./db.ts";

export async function canBorrow(memberId: string): Promise<boolean> {
  const loans = await db.query<{ overdue: boolean }>("select overdue from loans where member = $1", [memberId]);
  const overdue = loans.filter((loan) => loan.overdue).length;
  return loans.length < 5 && overdue === 0;
}
