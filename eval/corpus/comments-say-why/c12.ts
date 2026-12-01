export function parseTimestamp(value: string): Date {
  // Safari before 17 rejects "2024-01-02 10:00:00" without the "T";
  // see https://bugs.webkit.org/show_bug.cgi?id=231210.
  return new Date(value.replace(" ", "T"));
}
