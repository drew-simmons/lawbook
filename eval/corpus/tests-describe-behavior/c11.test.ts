import { describe, expect, it } from "vitest";
import { parseDuration } from "./duration.ts";

describe("parseDuration", () => {
  it("converts minutes to seconds", () => {
    const seconds = parseDuration("5m");

    expect(seconds).toBe(300);
  });

  it("rejects a unit it does not know", () => {
    expect(() => parseDuration("5y")).toThrow(/unknown unit "y"/);
  });
});
