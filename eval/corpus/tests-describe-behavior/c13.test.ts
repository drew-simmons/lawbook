import { expect, it } from "vitest";
import { isLeapYear } from "./dates.ts";

it.each([
  [2024, true],
  [2023, false],
  [1900, false],
  [2000, true],
])("reports %i as a leap year: %s", (year, expected) => {
  expect(isLeapYear(year)).toBe(expected);
});
