const USE_V1_SEARCH = false;

export function search(index: Map<string, string[]>, term: string): string[] {
  if (USE_V1_SEARCH) {
    return [...index.keys()].filter((key) => key.includes(term));
  }
  return index.get(term.toLowerCase()) ?? [];
}
