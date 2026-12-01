export async function fetchQuote(symbol: string): Promise<number> {
  try {
    const response = await fetch(`https://quotes.example.com/${symbol}`, { signal: AbortSignal.timeout(2000) });
    return ((await response.json()) as { price: number }).price;
  } catch {
    return fetchQuote(symbol);
  }
}
