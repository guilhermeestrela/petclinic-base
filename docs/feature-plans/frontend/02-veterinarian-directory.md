# Frontend 02: Veterinarian directory

**Status:** Proposed

## Paired backend plan

`../backend/03-veterinarian-directory.md`

## Goal

Render the veterinarian list from the approved API contract.

## Tasks

- [ ] Add a typed client for the agreed list query/response; do not mirror the legacy JAXB envelope by assumption.
- [ ] Render name and specialties, including a localized empty-specialty label.
- [ ] Add five-item paging controls and loading, empty, and generic error states.
- [ ] Add component tests and a browser flow against the paired backend; verify ordering and page transitions.

## Acceptance

- The UI shows the backend's approved alphabetical order and five results per page.
- Empty catalog is an empty state; invalid page behavior follows the API contract.
- No veterinarian mutation controls are shown.

## Sources

- `../../../../spring-petclinic/_reversa_sdd/veterinarios/requirements.md`, VET-RF-01 through VET-RF-04, VET-CA-01/02/04/05/09/10
- `../../../../spring-petclinic/_reversa_sdd/validated-decisions.md`, VET-D-03
