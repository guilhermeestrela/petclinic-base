# Backend 07: Edit owner

**Status:** Proposed

## Goal

Update an owner's contact fields without allowing the request to replace that owner's identity.

## Dependencies

Owner profile query and create-owner field validation.

## Tasks

- [ ] Implement `PUT /owners/{ownerId}` with the shared `OwnerInput` schema; return 404 `NOT_FOUND` or 400 `VALIDATION_FAILED` as applicable.
- [ ] Load the owner by route ID; treat identity as server-owned and accept only editable contact fields.
- [ ] Reuse create-owner validation and persist only valid updates.
- [ ] Add use-case and HTTP tests for valid update, invalid phone/fields, missing owner, and attempted identity substitution.

## Acceptance

- Only the route-selected owner is updated.
- Invalid input does not persist.
- A client-supplied body ID cannot redirect the update to another owner.
- Error status/body follow the shared API contract.

## Sources

- `../../../../spring-petclinic/_reversa_sdd/responsaveis/requirements.md`, RESP-RF-04/09, RESP-RN-04, RESP-CA-09 through RESP-CA-11
- `../../../../spring-petclinic/_reversa_sdd/flowcharts/owner-processUpdateOwnerForm.md`
