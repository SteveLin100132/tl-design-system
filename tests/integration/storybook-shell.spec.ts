import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("storybook shell integration", () => {
  it("keeps empty story baseline", () => {
    const story = readFileSync("apps/storybook/src/empty.stories.tsx", "utf8");
    expect(story).toContain("Storybook placeholder only");
  });
});
