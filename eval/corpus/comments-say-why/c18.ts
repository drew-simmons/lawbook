export interface RateLimit {
  /** Requests allowed per window; 0 blocks every request. */
  limit: number;
  /** Window length in seconds, not milliseconds, to match the gateway's config. */
  window: number;
  /** Requests beyond `limit` that queue instead of failing. */
  burst: number;
}
