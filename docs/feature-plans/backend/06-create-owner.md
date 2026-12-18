# Backend 06: Create owner

**Status:** Proposed

## Goal

Validate and persist a new owner.

## Tasks

- [ ] Define the create request and field-error representation in the API contract.
- [ ] Validate required first/last name (max 30 each), address (max 255), city (max 80), and exactly ten phone digits.
- [ ] Persist a valid owner and return the approved created result with its identifier.
- [ ] Add use-case tests and HTTP tests for valid input, each boundary, missing/blank fields, and no-write-on-invalid behavior.

## Acceptance

- Invalid data does not write to PostgreSQL.
- Valid data creates one owner and returns the identifier needed for the profile route.
- No unvalidated trimming, phone formatting, or uniqueness behavior is added.

## Sources

- `../../../../spring-petclinic/_reversa_sdd/responsaveis/requirements.md`, RESP-RF-01, RESP-RN-01, RESP-CA-01/02
