# Shared implementation decisions

**Status:** Resolved for implementation

This plan records the cross-cutting choices that apply to the paired backend and frontend plans. These are engineering decisions for this repository; they do not change validated Petclinic behavior.

## Decisions

- Use TypeScript for all application code.
- Keep one React frontend Nx application and one Express backend Nx application. Each has independent entrypoints, composition roots, build targets, and start targets. Additional service applications require separate domain evidence.
- Build the React app as a Vite single-page application using React Router.
- Define the HTTP API as REST/JSON under `/api/v1`. Keep its OpenAPI contract at [`../contracts/petclinic-api.yaml`](../contracts/petclinic-api.yaml); backend feature plans update that contract before paired frontend implementation begins.
- Send `Accept-Language: pt-BR` or `Accept-Language: en` from the frontend. API responses use stable error codes and field codes; user-facing translations live in the frontend.
- Use PostgreSQL through `pg`, SQL migrations through `node-pg-migrate`, and PostgreSQL for integration tests. Do not use an ORM or support another database.
- Use Vitest for unit/component tests, Supertest for HTTP tests, and Playwright for browser flows. Nx targets own those commands. Integration tests use a dedicated disposable PostgreSQL database and never target a developer's configured application database.
- Expose `GET /healthz` for process liveness and `GET /readyz` for readiness. Readiness returns 503 when PostgreSQL cannot accept a connection; liveness does not depend on PostgreSQL.
- Do not include authentication in the initial scope. Local network context does not establish network ACLs or remove the need for safe errors and secret handling.
- Deploy frontend and backend as separate Kubernetes workloads. Run both apps and PostgreSQL through Docker Compose for local development. PostgreSQL remains its own service and is not embedded in either application image.
- Default and fallback UI locale is Portuguese (Brazil). Support English. Persist an explicit user selection in `localStorage`; missing or invalid preferences resolve to `pt-BR`.
- Veterinarian pages contain five entries and use database-backed pagination ordered by last name, first name, then stable ID, with deterministic case-insensitive ordering. Do not require a production seed dataset or run a legacy database migration; a development seed fixture can use the historical sample data, and empty results remain valid.

## Shared API error convention

- Validation errors return HTTP 400 with `error.code: "VALIDATION_FAILED"` and a `fields` object keyed by request field; each value is a stable code such as `REQUIRED`, `TOO_LONG`, `INVALID_FORMAT`, or `INVALID_DATE`.
- Missing route resources return HTTP 404 with `error.code: "NOT_FOUND"`.
- Owner-scoped duplicate pet names return HTTP 409 with `error.code: "PET_NAME_ALREADY_EXISTS"` and the `name` field code `DUPLICATE`.
- Unexpected errors return HTTP 500 with `error.code: "INTERNAL_ERROR"`. Responses never include exception, SQL, configuration, or stack details.
- Error codes and field codes are stable API values, not translated prose. The frontend maps them to localized messages.

## Exact runtime and library versions

The complete direct dependency pins and package ownership are maintained in the [dependency pin catalog](dependency-versions.md). Keep manifest entries exact and synchronize the lockfile. ADRs record the pinning policy and material runtime choices. The catalog is the only plan-level version list.

## Readiness

Cross-cutting decisions are resolved. Remaining checkboxes in the feature plans describe implementation work, not unanswered product or architecture decisions. Backend feature plans publish their endpoint schemas and examples in the OpenAPI contract before paired frontend work starts.

## Sources

- `../../../spring-petclinic/_reversa_sdd/validated-decisions.md`
- `../../../spring-petclinic/_reversa_sdd/architecture.md`
- `../adr/0002-application-architecture.md`, `0003-fixed-runtime-and-framework-versions.md`, `0008-confirmed-target-stack.md`, `0009-react-shell-rendering.md`, `0010-typescript-and-application-split.md`, `0011-application-toolchain-and-api-conventions.md`, `0012-canonical-openapi-contract.md`
