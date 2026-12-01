export function parsePort(value: string): number {
  const port = Number.parseInt(value, 10);
  if (Number.isNaN(port) || port < 1 || port > 65535) {
    throw new RangeError(`port must be between 1 and 65535, got "${value}"`);
  }
  return port;
}
