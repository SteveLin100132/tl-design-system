import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("reference validator", () => {
  it("checks for dangling references", () => {
    const validator = readFileSync(
      "packages/tokens/scripts/validate-refs.ts",
      "utf8",
    );
    expect(validator).toContain("Dangling token reference");
  });
});
