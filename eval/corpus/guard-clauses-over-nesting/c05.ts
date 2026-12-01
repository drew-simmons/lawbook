export function parseHeader(line: string | undefined): Header | null {
  if (line !== undefined) {
    const colon = line.indexOf(":");
    const name = line.slice(0, colon).trim().toLowerCase();
    const value = line.slice(colon + 1).trim();
    const parts = value.split(";").map((part) => part.trim());
    const [primary, ...params] = parts;
    const options = Object.fromEntries(
      params.map((param) => {
        const [key, raw] = param.split("=");
        return [key, raw?.replace(/^"|"$/g, "")];
      }),
    );
    return { name, value: primary ?? "", options };
  } else {
    return null;
  }
}

interface Header { name: string; value: string; options: Record<string, string | undefined> }
