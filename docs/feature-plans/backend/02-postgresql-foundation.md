# Backend 02: PostgreSQL foundation

**Status:** Proposed

## Goal

Set up a repeatable PostgreSQL connection and schema-change workflow without designing the full Petclinic schema.

## Dependencies

Backend Express shell. PostgreSQL is the only supported database. Use `pg` for parameterized SQL and connection pooling, and `node-pg-migrate` for schema changes; no ORM is used.

## Dependency pins

| Package | Version | Purpose |
| --- | --- | --- |
| `pg` | `8.23.1` | PostgreSQL client and pool |
| `@types/pg` | `8.23.1` | PostgreSQL client declarations |
| `node-pg-migrate` | `9.0.1` | Versioned SQL schema migrations |

Use Docker Compose for local PostgreSQL. Integration tests must use a dedicated disposable database configured separately from the application database, and must refuse to run if their dedicated test URL is missing. No historical data is migrated.

## Tasks

- [ ] Add environment-based PostgreSQL configuration and a reusable connection lifecycle.
- [ ] Add the approved migration/schema runner with a clean baseline; do not import historical data.
- [ ] Add an isolated PostgreSQL integration-test setup and one connection/schema smoke test.
- [ ] Document safe local startup and reset procedures that cannot target an existing database accidentally.

## Acceptance

- A clean database initializes repeatably and the app connects using local configuration.
- H2/MySQL compatibility is not added.
- No domain tables are created until a backend feature needs them.
- Credentials are not exposed in responses or logs.
- The application database is configured with `DATABASE_URL`; integration tests use `TEST_DATABASE_URL` and never fall back to `DATABASE_URL`.

## Sources

- `../../../../spring-petclinic/_reversa_sdd/validated-decisions.md`, D-02, VET-INV-01
- `../../../../spring-petclinic/_reversa_sdd/deployment.md`
- `../../adr/0008-confirmed-target-stack.md`
