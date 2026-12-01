const RATES_URL = "https://rates.example.com/latest";

export async function fetchUsdRates(): Promise<Record<string, number>> {
  const response = await fetch(`${RATES_URL}?base=USD`, { signal: AbortSignal.timeout(5000) });
  if (!response.ok) {
    throw new Error(`rates request failed with ${response.status}`);
  }
  return ((await response.json()) as { rates: Record<string, number> }).rates;
}
