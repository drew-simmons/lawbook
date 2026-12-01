export function normalizeTags(raw: string): string[] {
  // split the string on commas
  const parts = raw.split(",");
  // trim whitespace from each part
  const trimmed = parts.map((part) => part.trim());
  // lowercase each tag
  const lower = trimmed.map((part) => part.toLowerCase());
  // remove empty tags
  const nonEmpty = lower.filter((part) => part.length > 0);
  // remove duplicates and return
  return [...new Set(nonEmpty)];
}
