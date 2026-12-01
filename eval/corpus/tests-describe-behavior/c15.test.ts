import { beforeEach, describe, expect, it } from "vitest";
import { Cart } from "./cart.ts";

describe("Cart", () => {
  let cart: Cart;

  beforeEach(() => {
    cart = new Cart();
  });

  it("counts the quantity of every line", () => {
    cart.add("apple", 2);
    cart.add("pear", 1);

    expect(cart.count()).toBe(3);
  });

  it("refuses to remove an item it does not hold", () => {
    expect(() => cart.remove("pear", 1)).toThrow(/pear is not in the cart/);
  });
});
