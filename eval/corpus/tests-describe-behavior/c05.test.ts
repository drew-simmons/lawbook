import { expect, it } from "vitest";
import { Debouncer } from "./debounce.ts";

it("fires once after calls stop", async () => {
  let calls = 0;
  const debounced = new Debouncer(() => (calls += 1), 100);
  debounced.call();
  debounced.call();
  await new Promise((resolve) => setTimeout(resolve, 250));
  expect(calls).toBe(1);
});
