export type Format = "json";

export function serialize(data: unknown, format: Format = "json"): string {
  switch (format) {
    case "json":
      return JSON.stringify(data);
    default:
      throw new Error(`unsupported format ${format as string}`);
  }
}
