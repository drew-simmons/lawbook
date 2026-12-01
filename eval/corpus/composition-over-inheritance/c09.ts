export class Bird {
  fly(distance: number): string {
    return `flew ${distance}m`;
  }
}

export class Penguin extends Bird {
  override fly(_distance: number): string {
    throw new Error("penguins cannot fly");
  }
}
