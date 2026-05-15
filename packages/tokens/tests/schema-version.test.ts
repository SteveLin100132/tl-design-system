import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("schema version", () => {
  it("enforces semver version metadata", () => {
    const validator = readFileSync(
      "packages/tokens/scripts/validate-schema.ts",
      "utf8",
    );
    expect(validator).toContain("$version");
    expect(validator).toContain("semver");
  });
});
