import { Pool, PoolClient } from 'pg';

/**
 * Creates a connection pool from a PostgreSQL connection URL.
 */
export function createPool(databaseUrl: string): Pool {
  return new Pool({ connectionString: databaseUrl });
}

/**
 * Checks whether the database at the given URL is reachable.
 * Throws if the connection cannot be established.
 */
export async function checkHealth(databaseUrl: string): Promise<void> {
  const pool = createPool(databaseUrl);
  try {
    const client: PoolClient = await pool.connect();
    try {
      await client.query('SELECT 1');
    } finally {
      client.release();
    }
  } finally {
    await pool.end();
  }
}

/**
 * Closes a pool, waiting for all active clients to finish.
 */
export async function closePool(pool: Pool): Promise<void> {
  await pool.end();
}
