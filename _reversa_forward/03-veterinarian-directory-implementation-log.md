# Implementation Log — Backend 03: Veterinarian directory

**Feature plan:** `docs/feature-plans/backend/03-veterinarian-directory.md`
**Date:** 2026-12-23
**Executor:** OpenCode coding agent

## Scope

Read-only, paginated veterinarian query for the frontend directory over PostgreSQL. Five results per page, deterministic case-insensitive alphabetical order by last name, then first name, then stable ID; empty catalog is a valid result; out-of-range and below-one page indices resolve to the first page; failures do not leak SQL, stack traces, or configuration.

## Changed files

- `apps/backend/migrations/20261223000000_vets_schema.sql` — `vets`, `specialties`, `vet_specialties` tables (idempotent, `DROP TABLE IF EXISTS ... CASCADE`).
- `apps/backend/src/vets/veterinarian.ts` — `Veterinarian` entity, `VeterinarianPage` page shape, `VETERINARIAN_PAGE_SIZE = 5`.
- `apps/backend/src/vets/vets.repository.ts` — `VetDatabasePort`, `fetchVeterinarianPage` (count + ordered list, out-of-range re-run with offset 0), `totalPages`.
- `apps/backend/src/vets/vets.query.ts` — `listVeterinarians` use case (page-index contract) and `clampPage`.
- `apps/backend/src/routes/veterinarians.ts` — `GET /veterinarians` composition root; 400/404/500 error mapping.
- `apps/backend/src/routes/index.ts` — `/veterinarians` route registration.
- `apps/backend/src/vets/vets.test.ts` — 16 unit tests (ordering, paging, out-of-range, empty catalog, error paths).
- `apps/backend/src/routes/veterinarians.test.ts` — 5 HTTP boundary tests (200/400/404/500).
- `apps/backend/src/vets/vets.integration.test.ts` — 7 database-backed tests (12 total with the db suite).
- `apps/backend/vitest.integration.config.ts` — `fileParallelism: false` (node-pg-migrate advisory lock).
- `apps/backend/src/db/integration.integration.test.ts` — empty-baseline assertion updated to the vets migration.
- `apps/backend/.env.example` — `/veterinarians` endpoint documented.

## Decisions / deviations

- **Collation.** Ordering uses `ORDER BY lower(last_name) COLLATE "C", lower(first_name) COLLATE "C", id`, matching the shared decision for deterministic case-insensitive ordering. Byte-order (`COLLATE "C"`) on lowercased values is stable and locale-independent; "Ervin" sorts before "Evan" ('r' < 'v').
- **Out-of-range page.** `fetchVeterinarianPage` re-runs the list query with offset 0 when the requested page exceeds the last page, so the returned rows match the reported first page. An empty catalog (`totalPages === 0`) keeps its empty result set rather than running a list query.
- **Empty catalog.** Returns `totalElements: 0, totalPages: 0, data: []` — a valid result, not an error.
- **Integration advisory lock.** node-pg-migrate's runner holds a PostgreSQL advisory lock for its single transaction; both the db and vets integration files run migrations, so `fileParallelism: false` is required in the integration config to avoid a cross-file collision.
- **Migration baseline.** The db integration test previously asserted an empty migration set; with the vets migration now on disk, its assertion records the vets schema as the only applied migration, and its `beforeAll` drops the vets schema before the reset so the runner's clean-baseline precondition holds.

## Verification

| Command | Result |
|---|---|
| `npx vitest run` (in `apps/backend`) | 6 files, 30 tests passing |
| `npx tsc --build tsconfig.build.json` (in `apps/backend`) | Clean, exit 0 |
| `TEST_DATABASE_URL="postgres://petclinic:petclinic@localhost:5432/petclinic_test" npm run test:integration` | 2 files, 12 tests passing |
| `docker exec petclinic-postgres psql ... \dt` | `vets`, `specialties`, `vet_specialties` present in `petclinic_test` |

## Remaining / known issues

None. The vets schema is applied to `petclinic_test` and the migration runner is not yet wired into backend `start()`. The paired frontend directory widget is committed; the backend route and contract are complete and green.
