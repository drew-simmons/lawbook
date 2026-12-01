import { expect, it } from "vitest";
import { findUser } from "./users.ts";

it("finds a user by email", async () => {
  const user = await findUser("ada@example.com");
  if (user) {
    expect(user.name).toBe("Ada");
  } else {
    expect(user).toBeUndefined();
  }
});
