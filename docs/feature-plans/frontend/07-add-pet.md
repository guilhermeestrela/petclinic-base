# Frontend 07: Add pet form

**Status:** Proposed

## Paired backend plan

`../backend/08-add-pet.md`

## Goal

Add a pet to the current owner's profile using the backend pet-type catalog.

## Tasks

- [ ] Load pet types from the approved catalog endpoint and render a required selection.
- [ ] Add name and birth-date fields with client feedback for required values and length/date limits.
- [ ] Submit within the selected owner's route; show duplicate and field errors returned by the backend.
- [ ] Add component tests and a browser flow for valid add, duplicate name, missing type, and return to profile.

## Acceptance

- Pet type is selected from server-provided values; the frontend does not create a local hard-coded catalog.
- Name is not silently trimmed; server remains authoritative for case-insensitive duplicate detection.
- Successful add displays the new pet under the selected owner.

## Sources

- `../../../../spring-petclinic/_reversa_sdd/responsaveis/requirements.md`, RESP-RF-05/06, RESP-RN-05 through RESP-RN-09, RESP-CA-12 through RESP-CA-17
