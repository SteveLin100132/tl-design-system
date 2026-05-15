import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("preview-only deployment guard rule set", () => {
  it("requires preview environment in both deployment targets", () => {
    const script = readFileSync(
      "tooling/deploy/preview-only-guard.mjs",
      "utf8",
    );
    expect(script).toContain('environment = "preview"');
    expect(script).toContain(
      "must not define production deployment in Phase 0",
    );
  });
});
