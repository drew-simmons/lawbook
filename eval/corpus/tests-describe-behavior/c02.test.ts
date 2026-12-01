import { expect, it } from "vitest";
import { Cart } from "./cart.ts";

it("cart works", () => {
  const cart = new Cart();
  cart.add("apple", 2);
  expect(cart.count()).toBe(2);
  cart.remove("apple", 1);
  expect(cart.count()).toBe(1);
  expect(() => cart.remove("pear", 1)).toThrow();
  cart.applyCoupon("SAVE10");
  expect(cart.total()).toBe(0.9);
  cart.clear();
  expect(cart.count()).toBe(0);
});
