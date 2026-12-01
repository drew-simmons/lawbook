export function renderList(items: string[], compact: boolean): string {
  if (compact) {
    return items.join(", ");
  }
  return items.map((item, index) => `${index + 1}. ${item}`).join("\n");
}
