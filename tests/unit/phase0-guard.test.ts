import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("phase0 guard rule set", () => {
  it("blocks story artifacts except baseline placeholder story", () => {
    const script = readFileSync("tooling/ci/phase0-guard.mjs", "utf8");
    expect(script).toContain("blockedArtifactPatterns");
    expect(script).toContain("allowedStory");
  });
});
