import { describe, expect, it } from "vitest";
import { canView } from "./access.ts";

describe("canView", () => {
  it("lets an owner see a private document", () => {
    expect(canView({ id: "u1", role: "member" }, { ownerId: "u1", visibility: "private" })).toBe(true);
  });

  it("hides a private document from other members", () => {
    expect(canView({ id: "u2", role: "member" }, { ownerId: "u1", visibility: "private" })).toBe(false);
  });
});
