# Backend 02: PostgreSQL foundation

**Status:** Proposed

## Goal

Set up a repeatable PostgreSQL connection and schema-change workflow without designing the full Petclinic schema.

## Dependencies

Backend Express shell and the shared decision for PostgreSQL client, schema tool, and integration-test setup.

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

## Sources

- `../../../../spring-petclinic/_reversa_sdd/validated-decisions.md`, D-02, VET-INV-01
- `../../../../spring-petclinic/_reversa_sdd/deployment.md`
- `../../adr/0008-confirmed-target-stack.md`
