import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("style-dictionary config", () => {
  it("declares required output platforms", () => {
    const config = readFileSync(
      "packages/tokens/style-dictionary.config.js",
      "utf8",
    );
    expect(config).toContain("css");
    expect(config).toContain("esm");
    expect(config).toContain("json");
    expect(config).toContain("tailwind");
  });
});
