import { runner } from 'node-pg-migrate';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Runs pending migrations against the given PostgreSQL connection URL.
 * Uses a clean baseline — no historical data is imported.
 */
export async function runMigrations(databaseUrl: string): Promise<void> {
  const migrationsDir = resolve(__dirname, '../../migrations');
  await runner({
    databaseUrl,
    direction: 'up',
    migrationsTable: 'pgmigrations',
    dir: migrationsDir,
    verbose: true,
    createSchema: true,
    advisoryLockMode: 'wait',
  });
}
