# Backend 03: Veterinarian directory

**Status:** Proposed

## Goal

Expose a read-only paginated veterinarian query for the frontend directory.

## Dependencies and fixed behavior

- Backend shell and PostgreSQL foundation.
- Order case-insensitively by last name, first name, then numeric ID. The ordering applies consistently to every page.
- Do not migrate historical database data. Keep production seed content outside this read-only feature; add the legacy sample dataset only as a development/test fixture. An empty production catalog is valid.

## Tasks

- [ ] Implement `GET /veterinarians?page=1` using [OpenAPI](../../contracts/petclinic-api.yaml): one-based page index, five records per page, empty `data` for an empty catalog, and page 1 for an invalid or out-of-range integer.
- [ ] Implement a read use case/query over PostgreSQL with five results per page and the approved alphabetical order.
- [ ] Add API-boundary tests for valid, empty, invalid/out-of-range pages, ordering, and data-access failure.

## Acceptance

- Returns paginated data with the fields agreed for the frontend.
- Empty catalog is a valid result; out-of-range pages resolve to the first page according to the contract.
- No veterinarian create/edit/delete routes are added.
- Only `GET /api/v1/veterinarians` is exposed; its response uses the shared paginated JSON schema.
- Failures do not leak SQL, stack traces, or configuration.

## Sources

- `../../../../spring-petclinic/_reversa_sdd/veterinarios/requirements.md`, VET-RF-01 through VET-RF-04, VET-CA-01 through VET-CA-10
- `../../../../spring-petclinic/_reversa_sdd/validated-decisions.md`, VET-D-01 through VET-D-03, VET-INV-01
