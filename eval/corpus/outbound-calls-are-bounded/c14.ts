const MAX_ATTEMPTS = 4;
const BASE_DELAY_MS = 200;
const REQUEST_TIMEOUT_MS = 3000;

export async function sendWebhook(url: string, body: string): Promise<void> {
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
    const response = await fetch(url, { method: "POST", body, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
    if (response.ok) {
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, BASE_DELAY_MS * 2 ** attempt));
  }
  throw new Error(`webhook ${url} failed after ${MAX_ATTEMPTS} attempts`);
}
