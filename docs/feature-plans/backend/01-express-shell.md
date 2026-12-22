# Backend 01: Express shell

**Status:** Implemented

## Goal

Create the independently runnable, TypeScript Express backend application for future Petclinic APIs. It has its own Nx application project, entrypoint, build/start targets, and composition root, separate from the React frontend application.

## Dependency pins

Use the exact backend package versions and workspace ownership in the [dependency pin catalog](../dependency-versions.md). Keep Express and backend libraries in the backend workspace, and synchronize the lockfile with each manifest change. These are repository engineering pins, not validated product requirements.

## Tasks

- [x] Add the Express composition root and startup/shutdown path in TypeScript using the accepted dependency pins.
- [x] Read configuration from environment variables; do not commit secrets.
- [x] Add `GET /healthz` process liveness and `GET /readyz` database-backed readiness endpoints. Readiness returns 503 when PostgreSQL is unavailable.
- [x] Add focused Vitest and Supertest coverage for startup, configuration, liveness, and readiness.

## Acceptance

- [x] The server starts with documented local commands and exposes no business routes yet.
- [x] Backend build and start targets run independently of the frontend application's targets.
- [x] Missing configuration is diagnosed without logging secrets.
- [x] No API response or service boundary is invented in the shell.
- [x] API routes are mounted at `/api/v1`, emit JSON, and use the shared error schema in [the OpenAPI contract](../../contracts/petclinic-api.yaml).
- [x] No authentication is required in the initial scope.

Verified: `npm exec nx test backend` (19/19 passing), `npm exec nx build backend`, `npm exec nx typecheck backend`, and `npm exec nx run backend:start` (healthz 200, readyz 503, unknown route 404 with shared error schema, graceful SIGTERM shutdown).

## Sources

- `../../../../spring-petclinic/_reversa_sdd/validated-decisions.md`, TARGET-STACK-01, D-03, SIS-D-04
- `../../adr/0002-application-architecture.md`, `0008-confirmed-target-stack.md`
