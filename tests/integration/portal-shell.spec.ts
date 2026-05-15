import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("portal shell integration", () => {
  it("renders skeleton landing and docs placeholders", () => {
    const landing = readFileSync("apps/portal/app/page.tsx", "utf8");
    const docs = readFileSync("apps/portal/app/docs/page.tsx", "utf8");

    expect(landing).toContain("Phase 0 skeleton landing page.");
    expect(docs).toContain("intentionally empty in Phase 0.");
  });
});
