export const QUOTE = '"';
export const SEPARATOR = ",";

export function needsQuoting(cell: string): boolean {
  return cell.includes(SEPARATOR) || cell.includes(QUOTE) || cell.includes("\n");
}

export function escapeQuotes(cell: string): string {
  return cell.replaceAll(QUOTE, QUOTE + QUOTE);
}

export function quoteCell(cell: string): string {
  return needsQuoting(cell) ? `${QUOTE}${escapeQuotes(cell)}${QUOTE}` : cell;
}

export function joinCells(cells: string[]): string {
  return cells.join(SEPARATOR);
}

export function toCsv(rows: string[][]): string {
  return rows.map((row) => joinCells(row.map(quoteCell))).join("\n");
}
