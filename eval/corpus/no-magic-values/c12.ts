export function lastIndexOfItem<T>(items: readonly T[], wanted: T): number {
  for (let i = items.length - 1; i >= 0; i -= 1) {
    if (items[i] === wanted) {
      return i;
    }
  }
  return -1;
}

export function initials(name: string): string {
  return name.split(" ").filter((part) => part !== "").map((part) => part[0]).join("");
}
