import { describe, expect, it } from "vitest";

import { Placeholder } from "./empty.stories";

describe("storybook interaction baseline", () => {
  it("can render placeholder story content", () => {
    const output = Placeholder.render?.();
    expect(output).toContain("placeholder");
  });
});
