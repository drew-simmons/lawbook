import { describe, expect, it } from "vitest";
import { parseDuration } from "./duration.ts";

describe("parseDuration", () => {
  it("parseDuration", () => {
    expect(parseDuration("5m")).toBe(300);
  });

  it("parseDuration 2", () => {
    expect(parseDuration("1h")).toBe(3600);
  });
});
