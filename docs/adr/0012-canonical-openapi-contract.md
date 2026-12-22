# ADR 0012: Keep one canonical OpenAPI contract

- **Status:** Accepted
- **Date:** 2026-12-22
- **Deciders:** Project owner
- **Supersedes:** None
- **Superseded by:** None

## Context

Backend and frontend feature work needs one stable public API description. The contract must be available before paired UI work starts and must include planned endpoints even when an endpoint has not yet been implemented. Parallel files with overlapping paths and different response shapes create uncertainty about which behavior clients should follow.

## Decision

- Maintain the target REST/JSON contract at [`../contracts/petclinic-api.yaml`](../contracts/petclinic-api.yaml) using OpenAPI 3.1.
- Define `/api/v1` as the API base path. Contract paths are relative to that base.
- Keep one authoritative OpenAPI file. Feature plans may link to it and explain rationale, but must not duplicate endpoint schemas in another OpenAPI file.
- Treat the OpenAPI file as the target client contract, not an inventory of only the endpoints currently implemented.
- Backend work updates the contract with its feature plan before paired frontend work starts. The implementation must conform before the feature is reported complete.
- Resolve API behavior from validated target requirements first, then the relevant feature plan and shared API decisions. Record unresolved product behavior as unknown rather than guessing.

## Alternatives considered

- Maintain separate target and implemented OpenAPI files. Rejected because consumers cannot tell which schema to implement against and the copies drift.
- Generate the only contract from route code. Rejected because the frontend needs a stable contract before backend implementation is complete.

## Consequences

- A planned operation can appear in the contract before its route ships. Feature status and implementation logs must make that distinction clear.
- Contract changes need review alongside the backend feature plan and HTTP-boundary verification.
- Contract validation should run in CI once an OpenAPI validator is selected and pinned.

## References

- [ADR 0011: application toolchain and API conventions](0011-application-toolchain-and-api-conventions.md)
- [Feature plan handoff](../feature-plans/README.md)
- [Shared API decisions](../feature-plans/00-shared-decisions.md)
