export function shouldRetry(attempt: Attempt, policy: Policy, force: boolean): boolean {
  if (!(policy.enabled && !(attempt.region === "eu" || attempt.legacy)) || (attempt.count > policy.max && !force) || (attempt.status >= 500 && attempt.status !== 501 && !attempt.idempotent)) {
    return false;
  }
  return true;
}

interface Attempt { count: number; region: string; legacy: boolean; status: number; idempotent: boolean }
interface Policy { enabled: boolean; max: number }
