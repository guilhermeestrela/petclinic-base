# Backend 01: Express shell

**Status:** Proposed

## Goal

Create the smallest runnable Express process for future Petclinic APIs.

## Tasks

- [ ] Add the Express composition root and startup/shutdown path using the approved runtime/language from shared decisions.
- [ ] Read configuration from environment variables; do not commit secrets.
- [ ] Add the health route only if its contract was approved in shared decisions.
- [ ] Add focused tests for startup, configuration, and the health contract if present.

## Acceptance

- The server starts with documented local commands and exposes no business routes yet.
- Missing configuration is diagnosed without logging secrets.
- No API response or service boundary is invented in the shell.

## Sources

- `../../../../spring-petclinic/_reversa_sdd/validated-decisions.md`, TARGET-STACK-01, D-03, SIS-D-04
- `../../adr/0002-application-architecture.md`, `0008-confirmed-target-stack.md`
