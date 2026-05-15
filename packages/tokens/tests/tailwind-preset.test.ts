import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("tailwind preset export", () => {
  it("emits preset object with extend colors", () => {
    const preset = readFileSync(
      "packages/tokens/dist/tailwind/preset.js",
      "utf8",
    );
    expect(preset).toContain("theme");
    expect(preset).toContain("extend");
    expect(preset).toContain("colors");
  });
});
