import { format } from "date-fns";

export function auditLine(user: string, at: Date): string {
  return `${format(at, "yyyy-MM-dd HH:mm:ss xxx")} ${user}`;
}

export function exportName(at: Date): string {
  return `export-${format(at, "yyyyMMdd'T'HHmm")}.csv`;
}
