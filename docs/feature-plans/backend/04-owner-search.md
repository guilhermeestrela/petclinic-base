# Backend 04: Owner search

**Status:** Complete

## Goal

Provide a paginated owner search by last-name prefix.

## Dependencies

PostgreSQL foundation and an agreed owner-search request/response shape.

## Tasks

- [x] Normalize a missing last name to an empty prefix; trim outer whitespace from a supplied value.
- [x] Query by prefix and return five results per page with page metadata. Zero, one, and multiple matches use the same response shape; no Spring redirects in Express.
- [x] Resolve invalid/out-of-range pages to page one according to the contract.
- [x] Add unit tests for normalization/paging and HTTP tests for zero, one, multiple, out-of-range, and repository-failure cases.

## Acceptance

- Prefix normalization and five-item pagination match the validated behavior.
- Query results include enough data for the frontend to identify and open an owner.
- Filter persistence between pages is not required; the API does not promise it.
- Errors follow the shared API convention and do not expose persistence details.

## Implementation Log

- Migration `20261223000100_owners_schema.sql` backs the read-only catalog.
- `src/owners/` mirrors the vets directory: `owner.ts` (domain types + `OWNER_PAGE_SIZE`), `owners.repository.ts` (prefix query + count, `OwnerDatabasePort`, `prefixPattern`, `totalPages`), `owners.query.ts` (normalization, pagination, `clampPage`).
- `src/routes/owners.ts` parses page, normalizes prefix, opens a pool, and maps failures to a stable 500. Mounted at `GET /owners` in `src/routes/index.ts`.
- Unit test `src/owners/owners.query.test.ts`, route test `src/routes/owners.test.ts`, integration test `src/owners/owners.integration.test.ts`.
- Coerce `id` to a JSON integer in `owners.repository.ts`; `pg` returns BIGINT as a string and the contract requires an integer.
- Verification: `npx vitest run` -> 8 files, 46 tests passed; `npx tsc --build tsconfig.build.json --dry` -> exit 0.
- Verification: `npm run test:integration` with disposable `TEST_DATABASE_URL=postgres://petclinic:petclinic@localhost:5432/petclinic_test` -> 3 files, 23 tests passed (owners migration tracked, empty catalog, prefix match, second page, missing-last-name prefix, out-of-range page, repository failure).

