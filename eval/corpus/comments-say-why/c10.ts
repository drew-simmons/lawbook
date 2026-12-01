// 2023-03-02 jdoe: switched to the v2 endpoint
// 2023-05-19 klee: added the region parameter
// 2024-01-08 jdoe: removed caching, see standup notes
export async function fetchRates(region: string): Promise<Record<string, number>> {
  const response = await fetch(`/api/v2/rates?region=${encodeURIComponent(region)}`);
  return (await response.json()) as Record<string, number>;
}
