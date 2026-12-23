import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { Pool } from "pg";
import {
  appliedMigrations,
  createTestPool,
  requireTestDatabaseUrl,
  resetIntegrationDatabase,
  runIntegrationMigrations,
  trackingTableExists,
  TestDatabaseUnconfiguredError,
} from "./integration.js";

describe("PostgreSQL integration", () => {
  let pool: Pool | undefined;

  beforeAll(async () => {
    // Refuses to run when the dedicated test database is missing.
    const databaseUrl = requireTestDatabaseUrl();
    pool = createTestPool(databaseUrl);

    // Start from a clean baseline so the smoke test is repeatable. Drop the
    // vets schema alongside the tracking table so the runner's empty-baseline
    // precondition holds even after other migrations land in the directory.
    await pool.query("DROP TABLE IF EXISTS vet_specialties, vets, specialties CASCADE");
    await resetIntegrationDatabase(pool);
  });

  afterAll(async () => {
    await pool?.end();
  });

  it("initializes a clean baseline by creating the tracking table", async () => {
    const databaseUrl = requireTestDatabaseUrl();
    await runIntegrationMigrations(databaseUrl);

    const pool = createTestPool(databaseUrl);
    try {
      // The clean baseline creates the pgmigrations tracking table even when no
      // schema migrations are present.
      expect(await trackingTableExists(pool)).toBe(true);
      // The vets schema is the only migration on disk; the runner records it
      // after a clean reset drops its rows.
      expect((await appliedMigrations(pool)).some((name) => name.startsWith("20261223000000_vets_schema"))).toBe(true);
    } finally {
      await pool.end();
    }
  });

  it("records the baseline in the tracking table", async () => {
    const databaseUrl = requireTestDatabaseUrl();
    await runIntegrationMigrations(databaseUrl);

    const pool = createTestPool(databaseUrl);
    try {
      // The tracking table exists and is queryable after the runner runs.
      expect(await trackingTableExists(pool)).toBe(true);
    } finally {
      await pool.end();
    }
  });
});

describe("requireTestDatabaseUrl", () => {
  it("throws when TEST_DATABASE_URL is missing", () => {
    expect(() => requireTestDatabaseUrl({})).toThrow(
      TestDatabaseUnconfiguredError,
    );
  });

  it("returns the URL when present", () => {
    const url = "postgres://user:pass@localhost:5432/test_db";
    expect(requireTestDatabaseUrl({ TEST_DATABASE_URL: url })).toBe(url);
  });
});
