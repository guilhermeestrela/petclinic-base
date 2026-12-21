# Backend 04: Owner search

**Status:** Proposed

## Goal

Provide a paginated owner search by last-name prefix.

## Dependencies

PostgreSQL foundation. The endpoint shape is fixed in [OpenAPI](../../contracts/petclinic-api.yaml).

## Tasks

- [ ] Normalize a missing last name to an empty prefix; trim outer whitespace from a supplied value.
- [ ] Implement `GET /owners?lastNamePrefix=&page=1`; a missing prefix means all owners. Return zero, one, or several results using the same five-item paginated response. Out-of-range pages resolve to page one.
- [ ] Resolve invalid/out-of-range pages to page one according to the contract.
- [ ] Add unit tests for normalization/paging and HTTP tests for zero, one, multiple, out-of-range, and repository-failure cases.

## Acceptance

- Prefix normalization and five-item pagination match the validated behavior.
- Query results include enough data for the frontend to identify and open an owner.
- Filter persistence between pages is not required; the API does not promise it.
- Errors follow the shared API convention and do not expose persistence details.

## Sources

- `../../../../spring-petclinic/_reversa_sdd/responsaveis/requirements.md`, RESP-RF-02, RESP-RN-02/03, RESP-CA-03 through RESP-CA-06
- `../../../../spring-petclinic/_reversa_sdd/validated-decisions.md`, RESP-D-07, D-06
