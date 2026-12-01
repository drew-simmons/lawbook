export type ParseResult = { ok: true; port: number } | { ok: false; error: string };

export function parsePort(value: string): ParseResult {
  const port = Number.parseInt(value, 10);
  if (Number.isNaN(port)) {
    return { ok: false, error: `port must be a number, got "${value}"` };
  }
  if (port < 1 || port > 65535) {
    return { ok: false, error: `port must be between 1 and 65535, got ${port}` };
  }
  return { ok: true, port };
}
