export function groupBy<T, K>(items: readonly T[], key: (item: T) => K): Map<K, T[]> {
  const groups = new Map<K, T[]>();
  for (const item of items) {
    const k = key(item);
    groups.set(k, [...(groups.get(k) ?? []), item]);
  }
  return groups;
}

export const byYear = (posts: { year: number }[]) => groupBy(posts, (post) => post.year);
export const byAuthor = (posts: { author: string }[]) => groupBy(posts, (post) => post.author);
