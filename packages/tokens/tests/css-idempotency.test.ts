import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("css idempotency", () => {
  it("keeps stable css output content", () => {
    const css = readFileSync("packages/tokens/dist/variables.css", "utf8");
    expect(css).not.toContain("Do not edit directly");
  });
});
