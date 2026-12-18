# Frontend 06: Edit owner form

**Status:** Proposed

## Paired backend plan

`../backend/07-edit-owner.md`

## Goal

Edit the selected owner's contact details.

## Tasks

- [ ] Load the form from the route-selected owner profile.
- [ ] Submit only editable fields; do not send a user-editable owner ID.
- [ ] Reuse create-owner field feedback and display backend validation/missing-owner errors safely.
- [ ] Add component tests and a browser flow for valid edit, invalid phone, and return to the same profile.

## Acceptance

- Successful edit returns to the same owner's profile.
- Client input cannot change which owner is updated.
- Invalid responses preserve field values and display field-level feedback.

## Sources

- `../../../../spring-petclinic/_reversa_sdd/responsaveis/requirements.md`, RESP-RF-04/09, RESP-CA-09 through RESP-CA-11
