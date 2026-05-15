import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("package boundary baseline", () => {
  it("exposes required tokens package entrypoints", () => {
    const pkg = readFileSync("packages/tokens/package.json", "utf8");
    expect(pkg).toContain("@tl/tokens");
    expect(pkg).toContain("./tailwind");
    expect(pkg).toContain("./variables.css");
    expect(pkg).toContain("./tokens.json");
  });

  it("keeps ui package export-only in index", () => {
    const uiIndex = readFileSync("packages/ui/src/index.ts", "utf8");
    expect(uiIndex.trim()).toBe('export * from "./placeholder";');
  });
});
