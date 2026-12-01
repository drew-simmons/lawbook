import { expect, it } from "vitest";
import { isLeapYear } from "./dates.ts";

it("leap years", () => {
  for (let year = 1990; year <= 2030; year += 1) {
    if (year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)) {
      expect(isLeapYear(year)).toBe(true);
    } else {
      expect(isLeapYear(year)).toBe(false);
    }
  }
});
