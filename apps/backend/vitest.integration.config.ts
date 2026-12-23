import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: false,
    environment: "node",
    // Integration tests require a dedicated TEST_DATABASE_URL and refuse to run
    // when it is missing. They are isolated from the default unit-test target.
    //
    // File parallelism is disabled because node-pg-migrate's runner holds a
    // PostgreSQL advisory lock for the duration of its single transaction; the
    // db and vets integration files both run migrations and must not overlap.
    include: ["src/**/*.integration.test.ts"],
    passWithNoTests: false,
    fileParallelism: false,
  },
});
