# ADR 0001: Use Spring Petclinic and Reversa records as product sources

- **Status:** Accepted
- **Date:** 2026-12-18
- **Deciders:** Project owner
- **Supersedes:** None
- **Superseded by:** None

## Context

This repository is a new implementation of the Spring Petclinic application. The sibling `spring-petclinic` checkout contains the legacy code and its Reversa engineering records. The old implementation is a Java/Spring MVC and Thymeleaf monolith; its structure does not define the target implementation. The Reversa records distinguish observed behavior from requirements confirmed for the rewrite, and preserve unresolved questions.

## Decision

- Use the legacy source code and Reversa records to understand existing domain behavior and user flows.
- Treat `_reversa_sdd/validated-decisions.md` and its linked unit specifications and contracts as the product behavior reference for the rewrite.
- Translate the requirements into the target architecture in this repository; do not port Spring controllers, JPA entities, or templates as architectural patterns.
- When a confirmed target requirement differs from observed legacy behavior, implement the confirmed target requirement. Preserve unresolved questions as open decisions instead of guessing.
- Keep the legacy repository read-only during work in this repository.

## Alternatives considered

- Port the legacy application structure directly. Rejected because the target uses a separately chosen React and Express architecture.
- Treat every observed legacy behavior as an immutable requirement. Rejected because the Reversa records distinguish confirmed target decisions from historical implementation details and unresolved gaps.

## Consequences

- Feature work should link to the relevant Reversa requirement, contract, or validated decision when applicable.
- Legacy behavior and target behavior may intentionally differ; reviews should use the validated target decision as the expected result.
- Reversa gaps remain visible until a product or engineering decision resolves them.

## References

- Legacy checkout: sibling repository `../../../spring-petclinic`.
- `../../../spring-petclinic/_reversa_sdd/architecture.md`
- `../../../spring-petclinic/_reversa_sdd/validated-decisions.md`
- `../../../spring-petclinic/_reversa_sdd/traceability/spec-impact-matrix.md`
- `../../../spring-petclinic/_reversa_sdd/openapi/petclinic.yaml`
