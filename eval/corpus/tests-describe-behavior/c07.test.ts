import { expect, it } from "vitest";
import { Registry } from "./registry.ts";

const registry = new Registry();

it("adds a plugin", () => {
  registry.add({ name: "auth" });
  expect(registry.size()).toBe(1);
});

it("lists the plugins added earlier", () => {
  expect(registry.names()).toEqual(["auth"]);
});

it("removes the plugin", () => {
  registry.remove("auth");
  expect(registry.size()).toBe(0);
});
