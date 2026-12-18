# Frontend 08: Edit pet form

**Status:** Proposed

## Paired backend plan

`../backend/09-edit-pet.md`

## Goal

Edit a pet's name, birth date, or type within its current owner.

## Tasks

- [ ] Load the pet and available type values from the approved APIs.
- [ ] Submit changes under the owner/pet route without offering owner transfer or delete controls.
- [ ] Show field and duplicate-name errors while retaining the user's input.
- [ ] Add component tests and a browser flow for valid update, unchanged name, duplicate name, and invalid future birth date.

## Acceptance

- Successful edit changes the selected pet in the current owner's profile.
- The frontend never allows changing a pet's owner.
- Server validation errors are shown without internal details.

## Sources

- `../../../../spring-petclinic/_reversa_sdd/responsaveis/requirements.md`, RESP-RF-07/09, RESP-CA-18 through RESP-CA-20
