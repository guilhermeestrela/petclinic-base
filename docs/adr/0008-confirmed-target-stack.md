# ADR 0008: Record the confirmed Petclinic product stack

- **Status:** Accepted
- **Date:** 2026-12-18
- **Deciders:** Project owner
- **Supersedes:** None
- **Superseded by:** None

## Context

The updated Reversa records confirm React for the frontend and Express for the backend, replacing the earlier Next.js direction. PostgreSQL and Kubernetes remain selected target technologies. They also explicitly leave workspace organization (including Nx), implementation language, framework versions, API contracts, PostgreSQL access, tests, and build/deployment details open. Docker for local development remains a conditional preference.

This repository was created with Nx as its engineering harness based on its setup guide. The repository also pins npm and includes TypeScript tooling, but no product source code has been added. These repository-level choices do not make Nx or TypeScript part of the validated product stack or resolve the other open questions. The npm choice is recorded separately in ADR 0003.

## Decision

- Treat React, Express, PostgreSQL, and Kubernetes as the current product stack.
- Keep Nx as this repository's workspace tooling under the engineering decision in ADR 0002. Revisit that choice if project requirements or the owner change the workspace direction.
- Do not treat the root TypeScript tooling dependency as a decision that product code must use TypeScript. Resolve JavaScript versus TypeScript before creating the first product project.
- Keep implementation details that Reversa marks open unresolved until requirements and engineering decisions settle them. In particular, do not infer API contracts, service boundaries, PostgreSQL schemas/access patterns, React rendering mode, or deployment topology from the legacy application.
- Treat local Docker as optional until its conditional preference is confirmed for a concrete development workflow.
- Do not add database adapters, deployment manifests, or service projects to the empty workspace before a real product project and its ownership are established.

## Alternatives considered

- Reintroduce Next.js because it appeared in the earlier target-stack entry. Rejected because the updated validated decision replaces it with React and Express.
- Treat Nx as a product requirement because it appeared beside Next.js in the earlier decision. Rejected because the updated Reversa explicitly leaves workspace organization open; this repository's Nx use is an independent engineering choice.
- Copy legacy database, API, or deployment structure directly. Rejected because the updated Reversa leaves those target implementation details open.

## Consequences

- Product work should use React and Express with PostgreSQL and Kubernetes as the target technologies, while keeping service boundaries and detailed integration/deployment design evidence-based.
- Exact React, React DOM, and Express versions, language, API contracts, database access, tests, and pipeline choices need explicit decisions before the corresponding project work.
- The empty workspace can retain its Nx harness without treating Nx as a validated product requirement.
- Docker-based local development is not assumed by default.

## References

- `../../../spring-petclinic/_reversa_sdd/validated-decisions.md` — `TARGET-STACK-01`
- `../../../spring-petclinic/_reversa_sdd/architecture.md`
- `../../../spring-petclinic/_reversa_sdd/deployment.md`
- `../../../spring-petclinic/_reversa_sdd/gaps.md`
- [ADR 0002: React FSD and Clean Architecture](0002-application-architecture.md)
- [ADR 0003: Runtime and framework versions](0003-fixed-runtime-and-framework-versions.md)
