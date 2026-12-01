import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { Debouncer } from "./debounce.ts";

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

it("fires once after calls stop for the delay", () => {
  const fire = vi.fn();
  const debounced = new Debouncer(fire, 100);

  debounced.call();
  debounced.call();
  vi.advanceTimersByTime(100);

  expect(fire).toHaveBeenCalledTimes(1);
});
