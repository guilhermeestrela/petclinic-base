import { Pool } from "pg";

/**
 * Health check that verifies PostgreSQL can accept a connection.
 *
 * The check is intentionally shallow: it opens a pooled connection, runs a
 * trivial query, and closes it. It performs no schema or migration checks.
 */

/**
 * Test whether PostgreSQL is reachable with the given connection string.
 *
 * @param databaseUrl A PostgreSQL connection string.
 * @param timeoutMs Maximum time to wait for the connection, in milliseconds.
 * @returns `true` when a connection succeeds within the timeout.
 */
export async function checkPostgreSQL(
  databaseUrl: string,
  timeoutMs = 3000,
): Promise<boolean> {
  const pool = new Pool({
    connectionString: databaseUrl,
    max: 1,
    connectionTimeoutMillis: timeoutMs,
    idleTimeoutMillis: 50,
  });

  try {
    await pool.query("SELECT 1");
    return true;
  } catch {
    return false;
  } finally {
    await pool.end();
  }
}
