import { mkdtempSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { describe, expect, it } from "vitest";
import { writeDtcgJson } from "../src/lib/write-dtcg";

describe("extract idempotency", () => {
  it("writes deterministic JSON output", () => {
    const dir = mkdtempSync(join(tmpdir(), "tokens-idempotency-"));
    const file = join(dir, "out.json");
    const payload = { b: 1, a: { z: 1, y: 2 } };

    writeDtcgJson(file, payload);
    const first = readFileSync(file, "utf8");
    writeDtcgJson(file, payload);
    const second = readFileSync(file, "utf8");

    expect(first).toBe(second);
  });
});
