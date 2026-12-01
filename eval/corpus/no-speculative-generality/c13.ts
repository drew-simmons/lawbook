export interface CsvOptions { delimiter: string; includeHeader: boolean }

const DEFAULTS: CsvOptions = { delimiter: ",", includeHeader: true };

export function toCsv(rows: string[][], options: Partial<CsvOptions> = {}): string {
  const { delimiter, includeHeader } = { ...DEFAULTS, ...options };
  const body = includeHeader ? rows : rows.slice(1);
  return body.map((row) => row.join(delimiter)).join("\n");
}
