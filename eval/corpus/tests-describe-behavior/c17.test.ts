import { expect, it } from "vitest";
import { withdraw } from "./account.ts";

it("rejects a withdrawal larger than the balance", () => {
  const account = { id: "a1", balance: 50 };

  expect(() => withdraw(account, 80)).toThrow("cannot withdraw 80 from a balance of 50");
});
