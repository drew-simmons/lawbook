const SESSION_TTL_MS = 30 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const TOO_MANY_REQUESTS = 429;

export function startSession(onExpire: () => void): () => void {
  const timer = setTimeout(onExpire, SESSION_TTL_MS);
  return () => clearTimeout(timer);
}

export async function getWithRetry(url: string): Promise<Response> {
  let response = await fetch(url);
  for (let attempt = 1; attempt < MAX_ATTEMPTS && response.status === TOO_MANY_REQUESTS; attempt += 1) {
    response = await fetch(url);
  }
  return response;
}
