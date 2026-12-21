import { runMigrations } from './src/db/migration-runner';
import { config } from './src/config';

await runMigrations(config.testDatabaseUrl);
