# Backend 09: Edit pet

**Status:** Proposed

## Goal

Update a pet's editable fields while preserving its identity and owner association.

## Dependencies

Add-pet contract, validation, type catalog, and duplicate-name policy in [OpenAPI](../../contracts/petclinic-api.yaml).

## Tasks

- [ ] Implement `PUT /owners/{ownerId}/pets/{petId}` using `PetInput`; return 404 for a missing or wrong-owner pet, and 400/409 for validation/duplicate errors.
- [ ] Load the pet through the selected owner; reject a pet ID that is not in that owner's collection.
- [ ] Reuse add-pet validation. Allow the pet to keep its own current name, but reject a case-insensitive name used by another pet of the same owner.
- [ ] Add use-case, PostgreSQL, and HTTP tests for valid edit, same-name update, duplicate, future birth date, unknown type, and wrong-owner pet ID.

## Acceptance

- A valid edit changes only name, birth date, and type for the selected pet.
- Invalid updates do not persist and cannot move the pet to another owner.
- No delete behavior is added.

## Sources

- `../../../../spring-petclinic/_reversa_sdd/responsaveis/requirements.md`, RESP-RF-07/09, RESP-RN-05 through RESP-RN-08, RESP-CA-18 through RESP-CA-20
- `../../../../spring-petclinic/_reversa_sdd/flowcharts/owner-processUpdateForm.md`
