import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("package boundary baseline", () => {
  it("keeps tokens schema placeholder implementation-free", () => {
    const schema = readFileSync("packages/tokens/src/schema.ts", "utf8");
    expect(schema).toContain("phase0");
    expect(schema).not.toMatch(/#[0-9a-f]{3,8}/i);
  });

  it("keeps ui package export-only in index", () => {
    const uiIndex = readFileSync("packages/ui/src/index.ts", "utf8");
    expect(uiIndex.trim()).toBe('export * from "./placeholder";');
  });
});
