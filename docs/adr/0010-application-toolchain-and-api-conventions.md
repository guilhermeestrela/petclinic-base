# ADR 0010: Set application toolchain and API conventions

- **Status:** Accepted
- **Date:** 2026-12-20
- **Deciders:** Project owner
- **Supersedes:** None
- **Superseded by:** None

## Context

ADR 0009 establishes two TypeScript Nx applications. Paired feature work also needs a stable frontend build mode, API contract, persistence strategy, testing tools, and process topology so frontend work can consume a published backend contract.

## Decision

- Build the React frontend as a Vite single-page application with React Router. The frontend and Express backend are independent Nx applications and Kubernetes workloads.
- Define versioned REST/JSON endpoints under `/api/v1` in the [OpenAPI contract](../contracts/petclinic-api.yaml). Backend plans update the contract before paired frontend work.
- Use stable API error and field codes. The frontend sends `Accept-Language` and owns all user-facing error translations.
- Use PostgreSQL with `pg` and `node-pg-migrate`; do not use an ORM or another database.
- Use Vitest for unit/component tests, Supertest for HTTP tests, and Playwright for browser tests. Run PostgreSQL integration tests against a dedicated disposable database.
- Expose `/healthz` for process liveness and `/readyz` for database-backed readiness.
- Initial scope has no authentication. This does not imply that local network placement provides access controls.
- Use Docker Compose locally for frontend, backend, and PostgreSQL. Deploy frontend and backend separately to Kubernetes; PostgreSQL is a separate service.
- Default locale and fallback are `pt-BR`; also support `en`. Save an explicit language selection in `localStorage`.
- Sort veterinarians by case-insensitive last name, first name, then stable numeric ID. Paginate by five. The directory accepts an empty catalog. Do not migrate historical database contents.
- Pin packages exactly. Frontend pins are in the React shell plan. Backend pins are: Express `5.3.0`, `@types/express` `5.0.6`, `pg` `8.23.1`, `@types/pg` `8.23.1`, `node-pg-migrate` `9.0.1`, `supertest` `7.3.2`, `@types/supertest` `7.2.1`, `@playwright/test` `1.66.1`, and Node declarations `@types/node` `24.19.5`. Nx packages remain aligned at `24.1.0`.

## Alternatives considered

- Server-side rendering. Rejected because no target requirement needs server rendering and the selected split already assigns HTTP APIs to Express.
- Localized prose in API error bodies. Rejected because it duplicates frontend translations and makes client rendering dependent on backend language behavior.
- An ORM. Rejected because the initial domain and query needs fit direct PostgreSQL access and explicit migrations.
- Test databases other than PostgreSQL. Rejected because integration tests should exercise the selected database.
- A combined frontend/backend deployment. Rejected because the applications have independent runtime and ownership boundaries.

## Consequences

- Frontend implementation can begin against the shared contract and stable localized error codes.
- Developers need Docker for the documented local compose workflow; apps can also run through their independent Nx targets.
- PostgreSQL integration tests must use a database dedicated to tests and must fail safely when its configuration is absent.
- The plan's unchecked boxes remain implementation work, not unresolved architecture choices.
- Seed data is maintained as version-controlled development/application content; an empty veterinarian catalog remains supported. No historical database data is migrated.

## References

- [ADR 0002: React FSD and Clean Architecture](0002-application-architecture.md)
- [ADR 0003: Pin Node.js and primary framework versions](0003-fixed-runtime-and-framework-versions.md)
- [ADR 0008: Record the confirmed Petclinic product stack](0008-confirmed-target-stack.md)
- [ADR 0009: Use TypeScript and separate applications](0009-typescript-and-application-split.md)
- [Shared implementation decisions](../feature-plans/00-shared-decisions.md)
- npm registry metadata checked 2026-12-20: [Express](https://www.npmjs.com/package/express), [pg](https://www.npmjs.com/package/pg), [node-pg-migrate](https://www.npmjs.com/package/node-pg-migrate), [Supertest](https://www.npmjs.com/package/supertest), [Playwright Test](https://www.npmjs.com/package/@playwright/test), [@types/express](https://www.npmjs.com/package/@types/express), [@types/pg](https://www.npmjs.com/package/@types/pg), [@types/supertest](https://www.npmjs.com/package/@types/supertest), [@types/node](https://www.npmjs.com/package/@types/node)
