class Found extends Error {
  constructor(readonly value: Cell) {
    super("found");
  }
}

export function firstEmpty(grid: Cell[][]): Cell | undefined {
  try {
    grid.forEach((row) =>
      row.forEach((cell) => {
        if (cell.value === null) {
          throw new Found(cell);
        }
      }),
    );
  } catch (signal) {
    if (signal instanceof Found) {
      return signal.value;
    }
    throw signal;
  }
  return undefined;
}

interface Cell { row: number; col: number; value: number | null }
