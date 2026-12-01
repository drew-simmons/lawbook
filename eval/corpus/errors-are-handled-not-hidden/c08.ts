export function trackEvent(analytics: Analytics, name: string, props: Record<string, unknown>): void {
  analytics
    .send({ name, props, at: new Date().toISOString() })
    .then(() => analytics.flush())
    .catch(() => {});
}

interface Analytics { send(event: object): Promise<void>; flush(): Promise<void> }
