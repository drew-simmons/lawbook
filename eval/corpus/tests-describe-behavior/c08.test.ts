import { expect, it } from "vitest";
import { latestRelease } from "./releases.ts";

it("finds the latest release of node", async () => {
  const release = await latestRelease("https://nodejs.org/dist/index.json");
  expect(release.version).toMatch(/^v\d+/);
});
