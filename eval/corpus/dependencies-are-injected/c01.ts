export function isTrialExpired(account: { trialEndsAt: number; plan: string }): boolean {
  return account.plan === "trial" && Date.now() > account.trialEndsAt;
}
