import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("design compliance rule set", () => {
  it("defines hardcoded value detection", () => {
    const script = readFileSync("tooling/ci/design-compliance.mjs", "utf8");
    expect(script).toContain("hardcodedDesignValuePattern");
  });

  it("enforces token-ready tailwind baseline", () => {
    const script = readFileSync("tooling/ci/design-compliance.mjs", "utf8");
    expect(script).toContain(
      "Tailwind config must preserve token-ready extension point comment.",
    );
  });
});
