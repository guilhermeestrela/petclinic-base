# Backend 11: Safe API errors

**Status:** Proposed

## Goal

Keep unexpected server failures and validation errors safe and consistent at the HTTP boundary.

## Tasks

- [ ] Finalize the shared API error convention from shared decisions: stable error codes/fields, status mapping, and validation representation.
- [ ] Add centralized Express error handling that maps expected validation/domain errors to that contract.
- [ ] Return a generic unexpected-failure response; keep exception, SQL, stack, and configuration details in server-side diagnostics only.
- [ ] Add HTTP tests for expected validation errors, unknown failures, and absence of internal details in response bodies.

## Acceptance

- Public error responses follow the chosen contract; no status/body is claimed as legacy behavior.
- Unexpected failures do not disclose internal details.
- Sensitive values are not written to logs.

## Sources

- `../../../../spring-petclinic/_reversa_sdd/validated-decisions.md`, SIS-D-03, D-06
- `../../../../spring-petclinic/_reversa_sdd/sistema/requirements.md`, SIS-RF-05
