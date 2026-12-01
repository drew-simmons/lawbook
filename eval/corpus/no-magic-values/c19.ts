export const httpDefaults = {
  timeoutMs: 5000,
  retries: 3,
  backoffMs: 200,
  userAgent: "acme-sync/2",
} as const;

export type HttpOptions = typeof httpDefaults;
