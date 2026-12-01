export function handle(obj: { info: { tags: string[]; owner: string } }): string[] {
  const info = obj.info;
  const stuff = info.tags.filter((x) => x.startsWith(info.owner));
  return stuff;
}
