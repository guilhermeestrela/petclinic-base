# Frontend 02: Veterinarian directory

**Status:** In progress

## Paired backend plan

`../backend/03-veterinarian-directory.md`

## Goal

Render the veterinarian list from the approved API contract.

## Tasks

- [x] Add a typed client for the agreed list query/response; do not mirror the legacy JAXB envelope by assumption.
- [x] Render name and specialties, including a localized empty-specialty label.
- [x] Add five-item paging controls and loading, empty, and generic error states.
- [x] Add component tests; verify ordering and page transitions via a mocked client.
- [ ] Browser flow against the paired backend (blocked: backend route not implemented; no local Postgres).

## Acceptance

- The UI shows the backend's approved alphabetical order and five results per page.
- Empty catalog is an empty state; invalid page behavior follows the API contract.
- No veterinarian mutation controls are shown.

## Notes

- Component tests mock `listVeterinarians` and verify alphabetical ordering and page transitions without a live backend.
- The browser flow (end-to-end against the paired Express `/veterinarians` route) remains blocked: the backend route is not implemented and no `TEST_DATABASE_URL`/Postgres is available locally.

## Sources

- `../../../../spring-petclinic/_reversa_sdd/veterinarios/requirements.md`, VET-RF-01 through VET-RF-04, VET-CA-01/02/04/05/09/10
- `../../../../spring-petclinic/_reversa_sdd/validated-decisions.md`, VET-D-03
