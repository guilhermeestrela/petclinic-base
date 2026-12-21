import { migrate } from 'node-pg-migrate';
import { Client } from 'pg';

/**
 * Runs pending migrations against the given PostgreSQL connection URL.
 * Uses a clean baseline — no historical data is imported.
 */
export async function runMigrations(databaseUrl: string): Promise<void> {
  const client = new Client({ connectionString: databaseUrl });
  await client.connect();
  try {
    await migrate({
      databaseUrl,
      direction: 'up',
      migrationsTable: 'pgmigrations',
      dir: './migrations',
      dryRun: false,
      verbose: true,
      createSchema: true,
      log: console.log,
    });
  } finally {
    await client.end();
  }
}
