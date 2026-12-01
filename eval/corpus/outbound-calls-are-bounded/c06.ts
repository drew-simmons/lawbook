export async function sendWebhook(url: string, body: string): Promise<void> {
  for (let attempt = 0; attempt < 10; attempt += 1) {
    const response = await fetch(url, { method: "POST", body, signal: AbortSignal.timeout(3000) });
    if (response.ok) {
      return;
    }
  }
  throw new Error(`webhook ${url} failed after 10 attempts`);
}
