import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("tailwind token utilities", () => {
  it("uses css variables in generated preset", () => {
    const preset = readFileSync(
      "packages/tokens/dist/tailwind/preset.js",
      "utf8",
    );
    expect(preset).toContain("var(--color-");
  });
});
