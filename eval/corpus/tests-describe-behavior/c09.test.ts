import { expect, test } from "vitest";
import { slugify } from "./slug.ts";

test("test1", () => {
  expect(slugify("Hello World")).toBe("hello-world");
});

test("works", () => {
  expect(slugify("  A  B ")).toBe("a-b");
});
