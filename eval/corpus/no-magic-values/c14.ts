export function splitPair(entry: string): [string, string] {
  const parts = entry.split("=");
  return [parts[0] ?? "", parts.slice(1).join("=")];
}

export function parseKeyValues(text: string): Map<string, string> {
  return new Map(text.split("\n").filter(Boolean).map(splitPair));
}
