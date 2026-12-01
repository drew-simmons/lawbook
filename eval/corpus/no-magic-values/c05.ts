export function saveSession(token: string): void {
  localStorage.setItem("acme.v3.session", token);
}

export function loadSession(): string | null {
  return localStorage.getItem("acme.v3.session");
}

export function clearSession(): void {
  localStorage.removeItem("acme.v3.session");
}
