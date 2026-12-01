import { expect, it } from "vitest";
import { latestRelease } from "./releases.ts";

it("picks the first entry of the release index", async () => {
  const fakeFetch = async () => Response.json([{ version: "v24.1.0" }, { version: "v24.0.0" }]);

  const release = await latestRelease("https://releases.test/index.json", fakeFetch);

  expect(release.version).toBe("v24.1.0");
});
