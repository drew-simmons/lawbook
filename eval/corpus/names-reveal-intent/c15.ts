export function shouldShowBanner(user: { plan: string; dismissedAt?: number }, now: number, snoozeMs: number): boolean {
  const isFreePlan = user.plan === "free";
  const wasDismissedRecently = user.dismissedAt !== undefined && now - user.dismissedAt < snoozeMs;
  return isFreePlan && !wasDismissedRecently;
}
