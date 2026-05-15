import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/visual",
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: [["list"]],
  globalSetup: "./tooling/test/playwright.setup.ts",
  use: {
    headless: true,
    screenshot: "only-on-failure",
  },
});
