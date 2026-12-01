export function readUntilEnd(items: Item[], strict: boolean): Item[] {
  const out: Item[] = [];
  let i = 0;
  let depth = 0;
  while (i < items.length && (items[i]!.type !== "end" || depth > 0) && !(items[i]!.skip && strict && !items[i]!.forced)) {
    const item = items[i]!;
    depth += item.type === "open" ? 1 : item.type === "close" ? -1 : 0;
    out.push(item);
    i += 1;
  }
  return out;
}

interface Item { type: string; skip: boolean; forced: boolean }
