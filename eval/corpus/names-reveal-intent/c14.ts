export function profileUrl(baseUrl: string, userId: string): string {
  return new URL(`/users/${encodeURIComponent(userId)}`, baseUrl).toString();
}

export function escapeHtml(text: string): string {
  return text.replace(/[&<>"]/g, (char) => `&#${char.charCodeAt(0)};`);
}

export function utf8Length(text: string): number {
  return new TextEncoder().encode(text).length;
}
