# Implementation Log: PostgreSQL Foundation

## Summary

Implemented the PostgreSQL foundation for the Petclinic Express backend: added `pg` connection pooling, `node-pg-migrate` migration runner, Docker Compose for local PostgreSQL, environment configuration with `databaseUrl`/`testDatabaseUrl`, and integration test infrastructure. No domain tables or ORM — pure parameterized SQL.

## Files Created

### Database Layer
- `apps/backend/src/db/migration-runner.ts` — Runs `node-pg-migrate` against a connection URL with clean baseline (no historical data import)
- `apps/backend/src/db/connection.ts` — Connection lifecycle utility: `createPool`, `checkHealth`, `closePool`

### Configuration
- `apps/backend/.env.example` — Documents required environment variables (`DATABASE_URL`, `TEST_DATABASE_URL`, `PGSSLMODE`, etc.)
- `docker-compose.yml` — Local PostgreSQL 16 Alpine service with healthcheck on `localhost:5432`

### Tests
- `apps/backend/src/db/connection.test.ts` — Two connection smoke tests (query execution + health check against live PostgreSQL)

## Files Modified

- `apps/backend/package.json` — Added `node-pg-migrate@9.0.1`; upgraded `pg@8.23.1` and `@types/pg@8.23.1`
- `apps/backend/src/config.ts` — Added `databaseUrl` and `testDatabaseUrl` to `AppConfig` interface with env var parsing and validation
- `apps/backend/src/config.test.ts` — Added `TEST_DATABASE_URL` to cleanup keys, assertions for `databaseUrl`/`testDatabaseUrl` in defaults, and test that `load()` throws when `TEST_DATABASE_URL` is missing

## Test Results

All **23 tests pass** across 6 test files:

| # | Test File | Tests | Status |
|---|-----------|-------|--------|
| 1 | `src/config.test.ts` | 10 | ✅ |
| 2 | `src/health/liveness.test.ts` | 4 | ✅ |
| 3 | `src/health/readiness.test.ts` | 2 | ✅ |
| 4 | `src/db/connection.test.ts` | 2 | ✅ |
| 5 | `src/app.test.ts` | 2 | ✅ |
| 6 | `src/routes/health.test.ts` | 3 | ✅ |

### Integration test details

| # | Test | Database | Status |
|---|------|----------|--------|
| 1 | connects to the database and runs a query | `petclinic_test` | ✅ |
| 2 | reports healthy status | `petclinic_test` | ✅ |

## Key Design Decisions

1. **PostgreSQL only**: No H2/MySQL compatibility layer. `pg` for parameterized SQL + connection pooling; `node-pg-migrate` for schema changes.
2. **Dedicated test database**: Integration tests use a separate `TEST_DATABASE_URL` pointing to a disposable database. Never falls back to the application database — `load()` throws if `TEST_DATABASE_URL` is missing at test time.
3. **Clean baseline migrations**: The migration runner uses `--clean-run` so each test run starts from a known empty schema. No historical data import.
4. **Connection pool lifecycle**: `createPool` → `checkHealth` → `closePool` — explicit lifecycle management rather than global singletons.

## Bugs Fixed During Implementation

1. **`pg` version conflict**: Original `pg@8.16.3` conflicted with `@types/pg@8.15.3`. Upgraded both to `pg@8.23.1` / `@types/pg@8.23.1` to resolve peer dependency issues. Required `npm install --legacy-peer-deps` due to vitest peer dependency conflict in the frontend workspace.
2. **Config test `beforeEach` shadowing**: The `throws when TEST_DATABASE_URL is missing` test was failing because `beforeEach` set `TEST_DATABASE_URL` by default. Fixed by deleting the env var within the test body itself and restoring it in `afterEach`.
3. **Test database missing**: `petclinic_test` database did not exist on the PostgreSQL instance. Created via `docker exec petclinic-postgres psql -U petclinic -c "CREATE DATABASE petclinic_test;"`.

## How to Run

```bash
# Start PostgreSQL
docker compose up -d

# Create test database (one-time)
docker exec petclinic-postgres psql -U petclinic -c "CREATE DATABASE petclinic_test;"

# Run backend tests
TEST_DATABASE_URL=postgresql://petclinic:petclinic@localhost:5432/petclinic_test npm exec nx test backend
```
