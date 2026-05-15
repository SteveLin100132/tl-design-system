import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("workspace linking baseline", () => {
  it("includes apps and packages globs", () => {
    const workspace = readFileSync("pnpm-workspace.yaml", "utf8");
    expect(workspace).toContain("apps/*");
    expect(workspace).toContain("packages/*");
  });
});
