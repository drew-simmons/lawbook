export interface Exporter { extension: string; serialize(rows: object[]): string }

export const csv: Exporter = {
  extension: "csv",
  serialize: (rows) => rows.map((row) => Object.values(row).join(",")).join("\n"),
};

export const json: Exporter = {
  extension: "json",
  serialize: (rows) => JSON.stringify(rows, null, 2),
};

export function exportRows(rows: object[], exporter: Exporter): { name: string; body: string } {
  return { name: `export.${exporter.extension}`, body: exporter.serialize(rows) };
}
