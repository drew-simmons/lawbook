export type Pricing = (base: number) => number;

export const standard: Pricing = (base) => base;
export const discounted = (percent: number): Pricing => (base) => base * (1 - percent / 100);

export class Checkout {
  constructor(private readonly pricing: Pricing) {}

  total(items: readonly number[]): number {
    return items.reduce((sum, item) => sum + this.pricing(item), 0);
  }
}
