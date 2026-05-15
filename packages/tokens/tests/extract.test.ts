import { describe, expect, it } from "vitest";
import { mapCssVarToRawPath } from "../src/lib/token-key-map";
import { inferTokenType } from "../src/lib/type-inference";

describe("extract helpers", () => {
  it("maps known css variable names to token key paths", () => {
    expect(mapCssVarToRawPath("--o500")).toBe("color.orange.o500");
    expect(mapCssVarToRawPath("--b600")).toBe("color.blue.b600");
    expect(mapCssVarToRawPath("--r-md")).toBe("dimension.radius.md");
    expect(mapCssVarToRawPath("--grad-brand")).toBe("gradient.brand");
  });

  it("infers token types from values", () => {
    expect(inferTokenType("#f97316")).toBe("color");
    expect(inferTokenType("8px")).toBe("dimension");
    expect(inferTokenType("180ms")).toBe("duration");
    expect(inferTokenType("ease")).toBe("cubicBezier");
    expect(inferTokenType("linear-gradient(90deg,#000,#fff)")).toBe("gradient");
  });
});
