# Backend 01: Express shell

**Status:** Proposed

## Goal

Create the independently runnable, TypeScript Express backend application for future Petclinic APIs. It has its own Nx application project, entrypoint, build/start targets, and composition root, separate from the React frontend application.

## Backend dependency pins

Use exact root manifest versions and synchronize the npm lockfile when implementing the backend:

| Package | Version | Purpose |
| --- | --- | --- |
| `express` | `5.3.0` | HTTP server |
| `@types/express` | `5.0.6` | Express TypeScript declarations |
| `@types/node` | `24.19.5` | Node 24 declarations |
| `supertest` | `7.3.2` | HTTP-boundary tests |
| `@types/supertest` | `7.2.1` | Supertest declarations |
| `@playwright/test` | `1.66.1` | Browser end-to-end tests |
| `typescript` | `6.0.3` | TypeScript compiler |
| `@nx/js` | `24.1.0` | Nx TypeScript build support |
| `@nx/vitest` | `24.1.0` | Nx unit-test integration |

PostgreSQL packages and their exact versions are pinned in [Backend 02](02-postgresql-foundation.md). These are repository engineering pins, not validated product requirements.

## Tasks

- [ ] Add the Express composition root and startup/shutdown path in TypeScript using the exact versions above.
- [ ] Read configuration from environment variables; do not commit secrets.
- [ ] Add `GET /healthz` process liveness and `GET /readyz` database-backed readiness endpoints. Readiness returns 503 when PostgreSQL is unavailable.
- [ ] Add focused Vitest and Supertest coverage for startup, configuration, liveness, and readiness.

## Acceptance

- The server starts with documented local commands and exposes no business routes yet.
- Backend build and start targets run independently of the frontend application's targets.
- Missing configuration is diagnosed without logging secrets.
- No API response or service boundary is invented in the shell.
- API routes are mounted at `/api/v1`, emit JSON, and use the shared error schema in [the OpenAPI contract](../../contracts/petclinic-api.yaml).
- No authentication is required in the initial scope.

## Sources

- `../../../../spring-petclinic/_reversa_sdd/validated-decisions.md`, TARGET-STACK-01, D-03, SIS-D-04
- `../../adr/0002-application-architecture.md`, `0008-confirmed-target-stack.md`
