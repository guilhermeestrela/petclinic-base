# Backend 10: Schedule visit

**Status:** Proposed

## Goal

Validate and save a future visit for a pet belonging to the selected owner.

## Dependencies

Owner profile, add-pet, PostgreSQL foundation, and the `VisitInput` contract in [OpenAPI](../../contracts/petclinic-api.yaml).

## Tasks

- [ ] Implement `POST /owners/{ownerId}/pets/{petId}/visits` using ISO `YYYY-MM-DD` dates and return HTTP 201 with the created visit.
- [ ] Require a date later than today in `America/Sao_Paulo`; reject null/blank, today, and past values.
- [ ] Require a nonblank description up to 255 characters.
- [ ] Verify the selected pet belongs to the selected owner before saving; add no time/date exclusivity rule.
- [ ] Add use-case tests around the local-day boundary and HTTP/PostgreSQL tests for valid visit, invalid dates/descriptions, and wrong-owner pet.

## Acceptance

- A valid visit is saved once and belongs to the pet/owner pair.
- Invalid values and mismatched associations do not persist.
- No veterinarian assignment or scheduling conflict rule is invented.

## Sources

- `../../../../spring-petclinic/_reversa_sdd/responsaveis/requirements.md`, RESP-RF-08/09, RESP-RN-10 through RESP-RN-13, RESP-CA-21 through RESP-CA-24
- `../../../../spring-petclinic/_reversa_sdd/validated-decisions.md`, D-01, D-05, D-06
