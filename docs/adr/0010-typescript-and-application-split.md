# ADR 0010: Use TypeScript and separate frontend and backend applications

- **Status:** Accepted
- **Date:** 2026-12-20
- **Deciders:** Project owner
- **Supersedes:** ADR 0008 statements leaving implementation language and the React/Express project split unresolved
- **Superseded by:** None

## Context

The confirmed target stack uses React and Express. ADR 0008 left language and workspace project organization open. The repository uses Nx as its engineering harness, and the frontend/backend feature plans already assign UI work to the frontend and API work to the backend. The root workspace has TypeScript tooling but no product applications yet.

## Decision

- Write all application code in TypeScript, including the frontend and backend applications.
- Create exactly two initial application units: a React frontend Nx application and an Express backend Nx application. Give each its own entrypoint, composition root, and independent build and start targets.
- Keep frontend UI and browser-only dependencies in the frontend application and its owned libraries. Keep Express, backend application logic, and persistence adapters in the backend application and its owned libraries.
- Keep Nx as engineering harness, not a validated product requirement. This decision does not establish additional backend services or their bounded contexts.
- Pin frontend dependencies as listed in [Frontend 01: React shell](../feature-plans/frontend/01-react-shell.md). Pin Express and its required declarations exactly before implementing the backend shell.

## Alternatives considered

- Leave JavaScript versus TypeScript open until implementation. Rejected because consistent typing across both applications is now an explicit repository direction.
- Combine React and Express in one application. Rejected because separate application lifecycles and ownership make the frontend/backend boundary explicit.
- Create one Nx application per backend service now. Rejected because product requirements have not established additional service boundaries.

## Consequences

- Both initial applications use TypeScript and can be built and started independently.
- Shared code must have explicit ownership and public Nx entrypoints; application-specific framework code cannot leak across the boundary.
- API contracts, PostgreSQL access, test design, rendering mode, and process topology are resolved by ADR 0011 and the paired plans. Service decomposition remains limited to the two initial applications until requirements establish other bounded contexts.
- The selected versions are engineering pins and do not change the validated Petclinic product requirements.

## References

- [ADR 0002: React FSD and Clean Architecture](0002-application-architecture.md)
- [ADR 0003: Pin Node.js and primary framework versions](0003-fixed-runtime-and-framework-versions.md)
- [ADR 0008: Record the confirmed Petclinic product stack](0008-confirmed-target-stack.md)
- [Feature plans](../feature-plans/README.md)
