export async function priceInCurrency(cents: number, currency: string): Promise<number> {
  const response = await fetch(`https://rates.example.com/latest?base=USD&symbols=${currency}`);
  const { rates } = (await response.json()) as { rates: Record<string, number> };
  const rate = rates[currency] ?? 1;
  return Math.ceil(cents * rate);
}
