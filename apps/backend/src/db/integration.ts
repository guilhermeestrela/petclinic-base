import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { Pool } from "pg";
import { runner } from "node-pg-migrate";

/**
 * Isolated integration-test helpers for PostgreSQL.
 *
 * These helpers require a dedicated, disposable `TEST_DATABASE_URL` so the suite
 * never touches the application database. The suite refuses to run when the
 * dedicated test URL is missing; it never falls back to `DATABASE_URL`.
 */

/**
 * Raised when the dedicated test database is not configured. The test suite
 * throws this before running so a missing `TEST_DATABASE_URL` is a hard error,
 * never a silent skip against the wrong database.
 */
export class TestDatabaseUnconfiguredError extends Error {
  constructor() {
    super(
      "TEST_DATABASE_URL is not set. Integration tests require a dedicated disposable database and never fall back to DATABASE_URL.",
    );
    this.name = "TestDatabaseUnconfiguredError";
  }
}

/**
 * Resolve the migrations directory relative to this source file so the helper
 * works from both the TypeScript source (`src/db/integration.ts`) and the
 * compiled output (`dist/db/integration.js`).
 */
function migrationsDir(): string {
  const candidates = [
    resolve(import.meta.dirname, "..", "migrations"),
    resolve(import.meta.dirname, "..", "..", "migrations"),
  ];

  for (const candidate of candidates) {
    if (existsSync(candidate)) {
      return candidate;
    }
  }

  // Fall back to the source layout; the runner will surface a clear error if
  // the directory is still missing.
  return candidates[0];
}

/**
 * Build a pooled connection to the dedicated test database.
 *
 * @param databaseUrl The `TEST_DATABASE_URL` connection string.
 * @param options Pool tuning for a short-lived test connection.
 */
export function createTestPool(
  databaseUrl: string,
  options: { max?: number; connectionTimeoutMillis?: number } = {},
): Pool {
  return new Pool({
    connectionString: databaseUrl,
    connectionTimeoutMillis: options.connectionTimeoutMillis ?? 10_000,
    idleTimeoutMillis: 0,
    max: options.max ?? 1,
  });
}

/**
 * Run pending migrations against the dedicated test database, creating the
 * tracking table as a clean baseline. Returns the migrations evaluated.
 */
export async function runIntegrationMigrations(
  databaseUrl: string,
): Promise<Awaited<ReturnType<typeof runner>>> {
  return runner({
    direction: "up",
    databaseUrl,
    dir: migrationsDir(),
    schema: "public",
    createSchema: false,
    migrationsTable: "pgmigrations",
    singleTransaction: true,
    migrationLoaderStrategies: [
      { extensions: [".sql"], loader: "sql" },
    ],
  });
}

/**
 * Read the set of migration names recorded in the tracking table.
 */
export async function appliedMigrations(
  pool: Pool,
): Promise<string[]> {
  const { rows } = await pool.query(
    "SELECT name FROM pgmigrations ORDER BY run_on",
  );
  return rows.map((row) => row.name as string);
}

/**
 * Test whether the `pgmigrations` tracking table exists in the database.
 */
export async function trackingTableExists(pool: Pool): Promise<boolean> {
  const query = await pool.query(
    `SELECT 1 FROM information_schema.tables WHERE table_name = 'pgmigrations'`,
  );
  return (query.rowCount ?? 0) > 0;
}

/**
 * Drop the `pgmigrations` tracking table to verify the test database can be
 * reset between runs.
 */
export async function resetIntegrationDatabase(pool: Pool): Promise<void> {
  await pool.query("DROP TABLE IF EXISTS pgmigrations");
}

/**
 * Resolve the dedicated test database URL, refusing to run when it is missing.
 *
 * @param source Environment variables to read. Defaults to `process.env`.
 * @throws {@link TestDatabaseUnconfiguredError} When `TEST_DATABASE_URL` is absent.
 */
export function requireTestDatabaseUrl(
  source: NodeJS.ProcessEnv = process.env,
): string {
  const databaseUrl = source.TEST_DATABASE_URL;
  if (!databaseUrl || databaseUrl.trim() === "") {
    throw new TestDatabaseUnconfiguredError();
  }
  return databaseUrl;
}
