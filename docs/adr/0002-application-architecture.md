# ADR 0002: Use React FSD and Clean Architecture for backend services

- **Status:** Accepted
- **Date:** 2026-12-18
- **Deciders:** Project owner
- **Supersedes:** The legacy analysis target-stack entry `TARGET-STACK-01` specifying Next.js, for this React/Express implementation
- **Superseded by:** None

## Context

The legacy Reversa records originally named Next.js in Nx. The current validated target stack replaces that with React and Express, and confirms PostgreSQL and Kubernetes. Reversa leaves workspace organization, language, versions, API contracts, persistence access, testing, and deployment details open. This repository uses Nx as its engineering workspace harness, as recorded in [ADR 0008](0008-confirmed-target-stack.md); that tooling choice is separate from the product stack. The legacy system is a monolith, so its module layout does not establish target service boundaries.

## Decision

- Build the frontend with React and organize frontend code according to Feature-Sliced Design. Use Nx projects and public package APIs for project boundaries; enforce FSD layer direction and avoid cross-slice internal imports.
- Use Express as the HTTP adapter where a backend service needs HTTP, and use Clean Architecture dependency direction within each service: domain, application, infrastructure, and transport/presentation.
- Use PostgreSQL as the target database and Kubernetes as the target deployment platform, as recorded in ADR 0008. Leave database access, schemas, API contracts, and deployment design open until requirements define them.
- Establish backend service boundaries only after product requirements and domain analysis identify the bounded contexts. Each service that is established owns its domain and persistence model, composition root, and deployment boundary.
- Integrate services through versioned APIs or events and service-owned adapters. Do not share service implementations or database models.
- Treat the Next.js target-stack note in legacy Reversa records as superseded for this repository. Reversa records remain authoritative for legacy behavior and validated product requirements.

## Alternatives considered

- Preserve the prior Next.js target-stack note. Rejected because the current validated target direction is React and Express.
- Copy the legacy Spring MVC monolith boundaries. Rejected because those boundaries describe implementation history, not the target implementation.
- Predefine service boundaries before domain analysis. Rejected because current requirements do not justify specific service boundaries.

## Consequences

- New frontend code follows the FSD layer and slice rules in the root and future scoped frontend instructions.
- Backend business rules remain independent of Express, storage, and external-service frameworks.
- Service extraction requires explicit contracts, deployment configuration, and ownership; moving files into a package alone does not create an independently deployed service.
- Add frontend and backend projects incrementally when requirements and ownership are clear.
- Do not infer workspace organization, API contracts, or deployment mechanics from the legacy source. Resolve those details through requirements and later engineering decisions.

## References

- `AGENTS.md`
- [ADR 0008: Confirmed target stack](0008-confirmed-target-stack.md)
- Legacy `../../../spring-petclinic/_reversa_sdd/architecture.md` and `../../../spring-petclinic/_reversa_sdd/validated-decisions.md`
