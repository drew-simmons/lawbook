import { expect, it } from "vitest";
import { issueToken, isExpired } from "./tokens.ts";

it("treats a fresh token as live", () => {
  const token = issueToken("user-1", 60);
  expect(token.expiresAt).toBeGreaterThan(Date.now());
  expect(isExpired(token)).toBe(false);
});
