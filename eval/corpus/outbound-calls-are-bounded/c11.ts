const WEATHER_TIMEOUT_MS = 5000;

export async function getWeather(city: string): Promise<{ tempC: number }> {
  const response = await fetch(`https://weather.example.com/v1/current?city=${encodeURIComponent(city)}`, {
    signal: AbortSignal.timeout(WEATHER_TIMEOUT_MS),
  });
  if (!response.ok) {
    throw new Error(`weather lookup for ${city} failed with ${response.status}`);
  }
  return (await response.json()) as { tempC: number };
}
