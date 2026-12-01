export function registerPlugins(app: App, plugins: Plugin[]): void {
  // Auth must run before rate limiting, so anonymous traffic gets the stricter limit.
  const ordered = [...plugins].sort((a, b) => a.priority - b.priority);
  for (const plugin of ordered) {
    app.use(plugin);
  }
}

interface Plugin { name: string; priority: number }
interface App { use(plugin: Plugin): void }
