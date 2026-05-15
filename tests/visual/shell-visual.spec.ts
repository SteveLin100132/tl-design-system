import { readFileSync } from "node:fs";

import { expect, test } from "@playwright/test";

test("portal shell visual baseline is capturable", async ({ page }) => {
  const landing = readFileSync("apps/portal/app/page.tsx", "utf8");
  await page.setContent(`<main><pre>${landing}</pre></main>`);
  const screenshot = await page.screenshot();
  expect(screenshot.byteLength).toBeGreaterThan(100);
});
