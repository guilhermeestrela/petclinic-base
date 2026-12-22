import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: false,
    environment: "node",
    // Unit tests run without a database. Integration tests that require a
    // dedicated TEST_DATABASE_URL run through the `test:integration` target.
    include: ["src/**/*.test.ts", "!src/**/*.integration.test.ts"],
    passWithNoTests: true,
  },
});
