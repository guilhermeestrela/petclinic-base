# Frontend 04: Owner profile

**Status:** Proposed

## Paired backend plan

`../backend/05-owner-profile.md`

## Goal

Show an owner's contact information, pets, and visit history.

## Tasks

- [ ] Add a client for the agreed profile response and load by route owner ID.
- [ ] Render personal fields, pets, and visits grouped under each pet.
- [ ] Add navigation affordances for create/edit owner, add/edit pet, and visit plans only as those paired features become available.
- [ ] Add component coverage and a browser flow for populated and empty child collections plus the agreed missing-owner experience.

## Acceptance

- Profile displays all response data in the right owner/pet relationship.
- No unrelated pet or visit is rendered.
- Missing-owner UI follows the approved error contract.

## Sources

- `../../../../spring-petclinic/_reversa_sdd/responsaveis/requirements.md`, RESP-RF-03, RESP-CA-07/08
- `../../../../spring-petclinic/_reversa_sdd/flowcharts/owner-getPet.md`
