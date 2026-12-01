export interface ExportOptions {
  delimiter: string;
  includeHeader: boolean;
  compress: boolean;
  encryptWith?: string;
}

const DEFAULTS: ExportOptions = { delimiter: ",", includeHeader: true, compress: false };

export function toCsv(rows: string[][], options: Partial<ExportOptions> = {}): string {
  const { delimiter, includeHeader } = { ...DEFAULTS, ...options };
  const body = includeHeader ? rows : rows.slice(1);
  return body.map((row) => row.join(delimiter)).join("\n");
}
