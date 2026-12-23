# Implementation Log — Backend 04: Owner search

**Feature plan:** `docs/feature-plans/backend/04-owner-search.md`
**Date:** 2026-12-23
**Executor:** OpenCode coding agent

## Scope

Paginated owner search by last-name prefix. Five results per page with page metadata; zero, one, and multiple matches use the same response shape. A missing last name is treated as an empty prefix (`COALESCE(last_name, '')`). Outer whitespace on a supplied value is trimmed; inner whitespace is preserved. Invalid or out-of-range page indices resolve to page one; a non-integer page returns 400. Failures surface a stable 500 and never leak SQL, stack traces, or configuration.

## Changed files

- `apps/backend/migrations/20261223000100_owners_schema.sql` — `owners` table (id, first_name, last_name, address, city, telephone) plus an index on `last_name`; idempotent `DROP TABLE IF EXISTS ... CASCADE`.
- `apps/backend/src/owners/owner.ts` — `Owner` + `OwnerPage` domain types, `OWNER_PAGE_SIZE = 5`.
- `apps/backend/src/owners/owners.repository.ts` — `OwnerDatabasePort`, `fetchOwnerPage` (count + prefix list, out-of-range re-run with offset 0), `prefixPattern`, `totalPages`.
- `apps/backend/src/owners/owners.query.ts` — `searchOwners` use case (normalization, pagination, `clampPage`).
- `apps/backend/src/owners/index.ts` — public entrypoint.
- `apps/backend/src/routes/owners.ts` — `GET /owners` composition root; 400/500 error mapping.
- `apps/backend/src/routes/index.ts` — `/owners` route registration.
- `apps/backend/src/owners/owners.query.test.ts` — unit tests for normalization and paging.
- `apps/backend/src/routes/owners.test.ts` — HTTP boundary tests (200/400/500).
- `apps/backend/src/owners/owners.integration.test.ts` — database-backed tests (migration tracking, empty catalog, prefix match, second page, missing-last-name prefix, out-of-range page, repository failure).
- `docs/feature-plans/backend/04-owner-search.md` — status set to Complete, verification recorded.

## Decisions / deviations

- **BIGINT to JSON integer.** `pg` returns `BIGINT` columns as strings; the contract requires `id` to be a JSON integer. `fetchOwnerPage` coerces `id` with `Number(record.id)`. The vets repository maps `id` directly, so this bug was latent there until an integration assertion exposed it.
- **Ordering.** List order is `ORDER BY o.id` for a stable, deterministic page sequence.
- **Out-of-range page.** `fetchOwnerPage` re-runs the list query with offset 0 when the requested page exceeds the last page, so the returned rows match the reported first page. An empty catalog (`totalPages === 0`) keeps its empty result set rather than running a list query.
- **Missing last name.** `COALESCE(last_name, '')` makes a missing last name match the empty-prefix query and never a non-empty prefix.

## Verification

| Command | Result |
|---|---|
| `npx vitest run` (in `apps/backend`) | 8 files, 46 tests passing |
| `npx tsc --build tsconfig.build.json --dry` (in `apps/backend`) | Clean, exit 0 |
| `TEST_DATABASE_URL="postgres://petclinic:petclinic@localhost:5432/petclinic_test" npm run test:integration` | 3 files, 23 tests passing |

The `petclinic_test` database is disposable; it is dropped and recreated before each run so seeded rows and the identity sequence never leak or shift across runs.

## Remaining / known issues

None. The owners migration is applied to `petclinic_test`, the contract already defines `/owners` and the `Owner`/`OwnerPage` schemas, and the backend is green. The paired frontend search UI is the next step.
