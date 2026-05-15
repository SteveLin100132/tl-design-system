import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("css output coverage", () => {
  it("contains root variable declarations", () => {
    const css = readFileSync("packages/tokens/dist/variables.css", "utf8");
    expect(css).toContain(":root");
    expect(css).toContain("--color-brand-primary");
    expect(css).toContain("--dimension-radius-md");
  });
});
