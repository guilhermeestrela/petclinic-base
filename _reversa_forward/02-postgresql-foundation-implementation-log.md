# Implementation Log — Backend 02: PostgreSQL foundation

**Feature plan:** `docs/feature-plans/backend/02-postgresql-foundation.md`
**Date:** 2026-12-22
**Executor:** OpenCode coding agent

## Scope

Repeatable PostgreSQL connection and schema-change workflow for `apps/backend`: a `node-pg-migrate`-based migration runner, isolated integration tests on a dedicated `TEST_DATABASE_URL`, Docker Compose for local PostgreSQL, and `.env.example` documentation. No domain tables created (clean baseline only).

## Changed files

- `apps/backend/src/migrate.ts` — migration runner CLI (candidate-based `resolveMigrationsDir()`).
- `apps/backend/src/db/integration.ts` — integration helpers: `migrationsDir()` resolver, `createTestPool`, `runIntegrationMigrations`, `appliedMigrations`, `trackingTableExists`, `resetIntegrationDatabase`, `requireTestDatabaseUrl`, `TestDatabaseUnconfiguredError`.
- `apps/backend/src/db/integration.integration.test.ts` — connection/schema smoke test + config guard (4 tests).
- `apps/backend/vitest.config.ts` — excludes `**/*.integration.test.ts` from the default unit-test target.
- `apps/backend/vitest.integration.config.ts` — dedicated integration runner (`passWithNoTests: false`).
- `apps/backend/tsconfig.build.json` — restored `include` (removed empty `files: []`), fixed `rowCount` nullability in `trackingTableExists`.
- `apps/backend/package.json` — `migrate` and `test:integration` scripts; pinned `pg@8.23.1`, `node-pg-migrate@9.0.1`.
- `docker-compose.yml` — single `postgres` service exposing two disposable databases.
- `docker/postgres/init.sql` — creates the `petclinic_test` integration database on first init.
- `.env.example` — `DATABASE_URL` / `TEST_DATABASE_URL` templates.
- `.gitignore` — ignores `.env` (keeps `.env.example` tracked).

## Decisions / deviations

- Runner uses `node-pg-migrate` programmatic `runner` with the SQL loader strategy: `migrationLoaderStrategies: [{ extensions: [".sql"], loader: "sql" }]`, `singleTransaction: true`, `createSchema: false`, `migrationsTable: "pgmigrations"`, `schema: "public"`.
- The clean baseline creates the `pgmigrations` tracking table even with an empty migrations directory, but records no rows into it.
- Migration directory lives at `apps/backend/migrations/` (empty). No `README` was added because the SQL loader reads all non-dotfiles.
- `trackingTableExists` uses `information_schema.tables` and `(query.rowCount ?? 0) > 0`; destructuring defaults do not narrow `null` under strict mode.
- `docker-compose.yml`: one `postgres` service on port 5432 with `petclinic:petclinic` credentials and `POSTGRES_DB: petclinic`; the bind-mounted `init.sql` creates the second, disposable `petclinic_test` database. The compose comment now matches the single service.

## Verification

| Command | Result |
|---|---|
| `npx nx run backend:build` | `1 task: 1 succeeded` |
| `npx nx run backend:typecheck` | `1 task: 1 succeeded` |
| `npx nx run backend:test` (default unit target) | 4 files, 19 tests passing; integration test excluded |
| `TEST_DATABASE_URL=postgres://petclinic:petclinic@localhost:5432/petclinic_test` `npx vitest run --config vitest.integration.config.ts` | 1 file, 4 tests passing |
| `DATABASE_URL=postgres://petclinic:petclinic@localhost:5432/petclinic` `node dist/src/migrate.js` | `No migrations to run!` — applied 0, clean baseline; only `pgmigrations` table present |
| `node dist/src/migrate.js` (no `DATABASE_URL`) | Exits with `[migrate] DATABASE_URL is required to start the backend.` — no secrets logged |

## Remaining / known issues

None. All four acceptance criteria are met. The migration runner is a separate CLI and is not wired into `start()`; `start()` still throws/exits when `DATABASE_URL` is missing. No domain tables exist until a backend feature requires them.
