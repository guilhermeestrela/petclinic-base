# ADR 0008: Record the confirmed Petclinic product stack

- **Status:** Accepted
- **Date:** 2026-12-18
- **Deciders:** Project owner
- **Supersedes:** None
- **Resolved decisions:** ADR 0009 settles the implementation language and frontend/backend application split; remaining decisions in this ADR stay in force

## Context

The updated Reversa records confirm React for the frontend and Express for the backend, replacing the earlier Next.js direction. PostgreSQL and Kubernetes remain selected target technologies. They also explicitly leave workspace organization (including Nx), implementation language, framework versions, API contracts, PostgreSQL access, tests, and build/deployment details open. Docker for local development remains a conditional preference.

This repository was created with Nx as its engineering harness based on its setup guide. It also pins npm. ADR 0009 now chooses TypeScript for application code and separate React and Express applications as engineering decisions; these choices are not validated Reversa product requirements and do not resolve the other open questions. The npm choice is recorded separately in ADR 0003.

## Decision

- Treat React, Express, PostgreSQL, and Kubernetes as the current product stack.
- Keep Nx as this repository's workspace tooling under the engineering decision in ADR 0002. Revisit that choice if project requirements or the owner change the workspace direction.
- Use TypeScript for application code and maintain separate React frontend and Express backend applications under ADR 0009.
- Resolve implementation details through repository ADRs and feature plans without presenting those choices as validated Reversa product requirements. See ADR 0010 for API conventions, persistence access, React rendering, test tooling, and process topology.
- Treat local Docker as optional until its conditional preference is confirmed for a concrete development workflow.
- Do not add database adapters, deployment manifests, or service projects to the empty workspace before a real product project and its ownership are established.

## Alternatives considered

- Reintroduce Next.js because it appeared in the earlier target-stack entry. Rejected because the updated validated decision replaces it with React and Express.
- Treat Nx as a product requirement because it appeared beside Next.js in the earlier decision. Rejected because the updated Reversa explicitly leaves workspace organization open; this repository's Nx use is an independent engineering choice.
- Copy legacy database, API, or deployment structure directly. Rejected because the updated Reversa leaves those target implementation details open.

## Consequences

- Product work should use React and Express with PostgreSQL and Kubernetes as the target technologies, while keeping service boundaries and detailed integration/deployment design evidence-based.
- Exact framework and library versions are recorded in the shell and shared decision plans. API, persistence, tests, locale defaults, and deployment conventions are recorded in ADR 0010 and the paired plans.
- The empty workspace can retain its Nx harness without treating Nx as a validated product requirement.
- Docker-based local development is not assumed by default.

## References

- `../../../spring-petclinic/_reversa_sdd/validated-decisions.md` — `TARGET-STACK-01`
- `../../../spring-petclinic/_reversa_sdd/architecture.md`
- `../../../spring-petclinic/_reversa_sdd/deployment.md`
- `../../../spring-petclinic/_reversa_sdd/gaps.md`
- [ADR 0002: React FSD and Clean Architecture](0002-application-architecture.md)
- [ADR 0003: Runtime and framework versions](0003-fixed-runtime-and-framework-versions.md)
