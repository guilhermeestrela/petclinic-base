# Backend 05: Owner profile query

**Status:** Proposed

## Goal

Return one owner's profile, pets, and visits to the frontend.

## Dependencies

Owner search and shared API error convention in [OpenAPI](../../contracts/petclinic-api.yaml).

## Tasks

- [ ] Implement `GET /owners/{ownerId}` using the `OwnerProfile` response schema, without exposing persistence models.
- [ ] Implement a read use case that fetches the owner and the pets/visits required by the profile.
- [ ] Enforce that every returned pet and visit belongs to the requested owner.
- [ ] Add unit/query and HTTP tests for an owner with data, an owner without pets/visits, a missing owner, and association boundaries.

## Acceptance

- Existing owner profile data includes personal fields, pets, and visits.
- No child record from another owner is returned.
- Missing owner returns 404 `NOT_FOUND` using the shared error response.
- Query is read-only.

## Sources

- `../../../../spring-petclinic/_reversa_sdd/responsaveis/requirements.md`, RESP-RF-03, RESP-CA-07/08
- `../../../../spring-petclinic/_reversa_sdd/flowcharts/owner-getPet.md`
- `../../../../spring-petclinic/_reversa_sdd/flowcharts/owner-loadPetWithVisit.md`
