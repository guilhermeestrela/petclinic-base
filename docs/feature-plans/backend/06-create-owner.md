# Backend 06: Create owner

**Status:** Proposed

## Goal

Validate and persist a new owner.

## Tasks

- [ ] Implement `POST /owners` using the shared `OwnerInput` schema and `VALIDATION_FAILED` field codes in [OpenAPI](../../contracts/petclinic-api.yaml).
- [ ] Validate required first/last name (max 30 each), address (max 255), city (max 80), and exactly ten phone digits.
- [ ] Persist valid input and return HTTP 201, the created owner, and a `Location` header containing its profile URL.
- [ ] Add use-case tests and HTTP tests for valid input, each boundary, missing/blank fields, and no-write-on-invalid behavior.

## Acceptance

- Invalid data does not write to PostgreSQL.
- Valid data creates one owner and returns the identifier needed for the profile route.
- No unvalidated trimming, phone formatting, or uniqueness behavior is added.

## Sources

- `../../../../spring-petclinic/_reversa_sdd/responsaveis/requirements.md`, RESP-RF-01, RESP-RN-01, RESP-CA-01/02
