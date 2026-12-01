import { parse } from "yaml";

export function readFrontMatter(text: string): Record<string, unknown> {
  const [, block = ""] = text.split("---", 3);
  // @ts-expect-error yaml's types say parse returns any, but our lint config bans implicit any here.
  const data: Record<string, unknown> = parse(block) ?? {};
  return data;
}
