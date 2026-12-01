export function pickWinner(entries: readonly Entry[]): Entry | undefined {
  const eligible = entries.filter((entry) => entry.verified && !entry.staff);
  return eligible[Math.floor(Math.random() * eligible.length)];
}

interface Entry { id: string; verified: boolean; staff: boolean }
