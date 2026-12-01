export type Clock = () => number;

export function isTrialExpired(account: { trialEndsAt: number; plan: string }, now: Clock): boolean {
  return account.plan === "trial" && now() > account.trialEndsAt;
}
