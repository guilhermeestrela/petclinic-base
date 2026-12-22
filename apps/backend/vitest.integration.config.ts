import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: false,
    environment: "node",
    // Integration tests require a dedicated TEST_DATABASE_URL and refuse to run
    // when it is missing. They are isolated from the default unit-test target.
    include: ["src/**/*.integration.test.ts"],
    passWithNoTests: false,
  },
});
