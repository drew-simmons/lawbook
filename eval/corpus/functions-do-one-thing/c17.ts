export interface PageQuery { page: number; perPage: number; sort: "asc" | "desc" }

export function paginate<T>(items: readonly T[], query: PageQuery, key: (item: T) => number): T[] {
  const ordered = [...items].sort((a, b) => (query.sort === "asc" ? key(a) - key(b) : key(b) - key(a)));
  const start = (query.page - 1) * query.perPage;
  return ordered.slice(start, start + query.perPage);
}
