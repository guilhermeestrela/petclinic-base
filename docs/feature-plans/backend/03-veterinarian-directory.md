# Backend 03: Veterinarian directory

**Status:** Proposed

## Goal

Expose a read-only paginated veterinarian query for the frontend directory.

## Dependencies and open decisions

- Backend shell and PostgreSQL foundation.
- Decide the alphabetical key, tie-breaker, and collation before implementing ordering. Alphabetical order is confirmed; the exact comparison is open.
- Decide how initial veterinarian/specialty data is provisioned. Historical data migration is not required; do not copy legacy seed data without approval.

## Tasks

- [ ] Define the target list request/response contract, including page indexing and empty results. Do not copy `/vets` or the legacy JAXB envelope automatically.
- [ ] Implement a read use case/query over PostgreSQL with five results per page and the approved alphabetical order.
- [ ] Add API-boundary tests for valid, empty, invalid/out-of-range pages, ordering, and data-access failure.

## Acceptance

- Returns paginated data with the fields agreed for the frontend.
- Empty catalog is a valid result; out-of-range pages resolve to the first page according to the contract.
- No veterinarian create/edit/delete routes are added.
- Failures do not leak SQL, stack traces, or configuration.

## Sources

- `../../../../spring-petclinic/_reversa_sdd/veterinarios/requirements.md`, VET-RF-01 through VET-RF-04, VET-CA-01 through VET-CA-10
- `../../../../spring-petclinic/_reversa_sdd/validated-decisions.md`, VET-D-01 through VET-D-03, VET-INV-01
