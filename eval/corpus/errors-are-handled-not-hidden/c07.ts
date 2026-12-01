export function withdraw(account: Account, amount: number): Account {
  if (amount <= 0) {
    throw new Error("invalid");
  }
  if (amount > account.balance) {
    throw new Error("error");
  }
  return { ...account, balance: account.balance - amount };
}

interface Account { id: string; balance: number }
