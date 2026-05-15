import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("ci gate smoke", () => {
  it("contains must-run compliance jobs", () => {
    const workflow = readFileSync(
      ".github/workflows/phase0-foundation-ci.yml",
      "utf8",
    );
    expect(workflow).toContain("Unit tests");
    expect(workflow).toContain("Storybook interaction tests");
    expect(workflow).toContain("Visual regression tests");
    expect(workflow).toContain("Design compliance");
  });
});
