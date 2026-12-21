# Backend 08: Add pet and pet-type catalog

**Status:** Proposed

## Goal

Expose a read-only pet-type catalog and add a pet to one existing owner.

## Dependencies and decisions

- Owner profile and PostgreSQL foundation.
- Use the catalog/create API schemas in [OpenAPI](../../contracts/petclinic-api.yaml). Enforce case-insensitive unique pet names within an owner with a PostgreSQL unique expression index.

## Tasks

- [ ] Implement `GET /pet-types`, returning `id` and `name`, ordered by name then ID.
- [ ] Validate pet name (required, max 30), birth date (required, not after today in `America/Sao_Paulo`), and a known required type.
- [ ] Verify the route owner exists; associate the pet only with that owner.
- [ ] Enforce case-insensitive duplicate names within the same owner without trimming the pet name. Return 409 `PET_NAME_ALREADY_EXISTS`; do not swallow other database failures.
- [ ] Add use-case and PostgreSQL integration tests for valid/invalid data, unknown type, duplicate/racing duplicate, and owner association; add HTTP tests for the catalog and create route.

## Acceptance

- Valid pet is linked to the selected owner.
- Duplicate pet name for that owner is rejected case-insensitively; another owner may use the same name.
- Invalid date, missing type, unknown type, or invalid owner does not persist.
- No pet-type administration or historical data migration is included.

## Sources

- `../../../../spring-petclinic/_reversa_sdd/responsaveis/requirements.md`, RESP-RF-05/06/09, RESP-RN-05 through RESP-RN-09, RESP-CA-12 through RESP-CA-17
- `../../../../spring-petclinic/_reversa_sdd/validated-decisions.md`, D-02, D-05, VET-INV-01
