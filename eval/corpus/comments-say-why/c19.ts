export function foldHeader(name: string, value: string): string {
  // RFC 5322 section 2.1.1 caps a line at 998 characters; fold well before that.
  const line = `${name}: ${value}`;
  return line.length <= 78 ? line : line.replace(/(.{1,76})(\s|$)/g, "$1\r\n ").trimEnd();
}
