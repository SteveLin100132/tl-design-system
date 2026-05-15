import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("turbo foundation baseline", () => {
  it("contains required tasks", () => {
    const turbo = JSON.parse(readFileSync("turbo.json", "utf8")) as {
      tasks?: Record<string, unknown>;
    };
    expect(turbo.tasks).toBeDefined();
    expect(turbo.tasks).toHaveProperty("build");
    expect(turbo.tasks).toHaveProperty("lint");
    expect(turbo.tasks).toHaveProperty("typecheck");
    expect(turbo.tasks).toHaveProperty("dev");
  });
});
