export interface LoanStore { loansFor(memberId: string): Promise<{ overdue: boolean }[]> }

const MAX_LOANS = 5;

export async function canBorrow(store: LoanStore, memberId: string): Promise<boolean> {
  const loans = await store.loansFor(memberId);
  return loans.length < MAX_LOANS && loans.every((loan) => !loan.overdue);
}
