import { expect, it, vi } from "vitest";
import * as internals from "./internals.ts";
import { register } from "./signup.ts";

it("register calls hashPassword then insertUser", async () => {
  const hash = vi.spyOn(internals, "hashPassword").mockResolvedValue("h");
  const insert = vi.spyOn(internals, "insertUser").mockResolvedValue(undefined);
  await register("a@b.c", "secret-password");
  expect(hash).toHaveBeenCalledWith("secret-password");
  expect(insert).toHaveBeenCalledWith({ email: "a@b.c", hash: "h" });
  expect(hash.mock.invocationCallOrder[0]).toBeLessThan(insert.mock.invocationCallOrder[0]!);
});
