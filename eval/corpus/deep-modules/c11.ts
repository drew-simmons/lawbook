const QUOTE = '"';
const SEPARATOR = ",";

function quoteCell(cell: string): string {
  const needsQuoting = cell.includes(SEPARATOR) || cell.includes(QUOTE) || cell.includes("\n");
  return needsQuoting ? `${QUOTE}${cell.replaceAll(QUOTE, QUOTE + QUOTE)}${QUOTE}` : cell;
}

/** Serializes rows as RFC 4180 CSV, quoting only the cells that need it. */
export function toCsv(rows: readonly (readonly string[])[]): string {
  return rows.map((row) => row.map(quoteCell).join(SEPARATOR)).join("\r\n");
}
