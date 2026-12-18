# Backend 05: Owner profile query

**Status:** Proposed

## Goal

Return one owner's profile, pets, and visits to the frontend.

## Dependencies

Owner search contract and the agreed missing-owner response.

## Tasks

- [ ] Define the profile response needed by the UI without exposing persistence models.
- [ ] Implement a read use case that fetches the owner and the pets/visits required by the profile.
- [ ] Enforce that every returned pet and visit belongs to the requested owner.
- [ ] Add unit/query and HTTP tests for an owner with data, an owner without pets/visits, a missing owner, and association boundaries.

## Acceptance

- Existing owner profile data includes personal fields, pets, and visits.
- No child record from another owner is returned.
- Missing-owner status/body follow the agreed contract; do not infer 404 from the Spring exception.
- Query is read-only.

## Sources

- `../../../../spring-petclinic/_reversa_sdd/responsaveis/requirements.md`, RESP-RF-03, RESP-CA-07/08
- `../../../../spring-petclinic/_reversa_sdd/flowcharts/owner-getPet.md`
- `../../../../spring-petclinic/_reversa_sdd/flowcharts/owner-loadPetWithVisit.md`
