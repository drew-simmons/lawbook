export function sumGrid(grid: number[][]): number {
  let total = 0;
  for (const row of grid) {
    for (const cell of row) {
      total += cell;
    }
  }
  return total;
}

export function transpose(grid: number[][]): number[][] {
  const width = grid[0]?.length ?? 0;
  return Array.from({ length: width }, (_, col) => grid.map((row) => row[col] ?? 0));
}
