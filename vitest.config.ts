import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: [
      "tests/unit/**/*.test.ts",
      "tests/integration/**/*.spec.ts",
      "apps/storybook/src/**/*.test.ts",
      "packages/**/tests/**/*.test.ts",
    ],
    setupFiles: ["./tooling/test/vitest.setup.ts"],
    environment: "node",
  },
});
