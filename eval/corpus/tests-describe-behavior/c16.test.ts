import { expect, it } from "vitest";
import { issueToken, isExpired } from "./tokens.ts";

it("treats a token as expired once its lifetime has passed", () => {
  const issuedAt = 1_700_000_000_000;
  const token = issueToken("user-1", 60, () => issuedAt);

  const expired = isExpired(token, () => issuedAt + 61_000);

  expect(expired).toBe(true);
});
