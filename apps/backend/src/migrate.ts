import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { runner } from "node-pg-migrate";
import { loadConfig } from "./config/env.js";

/**
 * Resolve the migrations directory relative to this source file so the runner
 * works from both the TypeScript source (`src/migrate.ts`) and the compiled
 * output (`dist/src/migrate.js`).
 */
function resolveMigrationsDir(): string {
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
 * Migration runner CLI.
 *
 * This is a standalone entry point (see the `migrate` script) and must never be
 * imported by the application startup path. It applies pending schema changes to
 * the application database configured with `DATABASE_URL`.
 *
 * It refuses to run without `DATABASE_URL` so it can never touch a database that
 * was not explicitly configured for this environment.
 */
async function main(): Promise<void> {
  const { databaseUrl } = loadConfig();

  if (!databaseUrl) {
    // loadConfig throws when DATABASE_URL is missing; guard keeps the public
    // contract explicit for callers that build a config without a URL.
    throw new Error("DATABASE_URL is required to run migrations.");
  }

  const results = await runner({
    direction: "up",
    databaseUrl,
    dir: resolveMigrationsDir(),
    schema: "public",
    createSchema: false,
    migrationsTable: "pgmigrations",
    singleTransaction: true,
    migrationLoaderStrategies: [
      { extensions: [".sql"], loader: "sql" },
    ],
  });

  const applied = results.filter((migration) => migration.timestamp > 0).length;
  // eslint-disable-next-line no-console
  console.log(
    `[migrate] applied ${applied} migration(s); ${results.length} total evaluated`,
  );
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  // eslint-disable-next-line no-console
  console.error(`[migrate] ${message}`);
  process.exit(1);
});
