export function shouldShowBanner(user: { plan: string; dismissedAt?: number }, now: number): boolean {
  let check = user.plan === "free";
  const flag = user.dismissedAt !== undefined && now - user.dismissedAt < 86_400_000;
  if (flag) {
    check = false;
  }
  return check;
}
