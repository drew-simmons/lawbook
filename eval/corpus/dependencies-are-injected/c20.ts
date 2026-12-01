export function formatDueDate(due: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(due);
}

export function isoDay(date: Date): string {
  return date.toISOString().slice(0, 10);
}
