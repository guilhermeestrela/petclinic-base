# Frontend 10: Safe error surfaces

**Status:** Proposed

## Paired backend plan

`../backend/11-safe-errors.md`

## Goal

Present understandable generic failures without exposing server internals.

## Tasks

- [ ] Add a React error boundary and a generic page for unexpected rendering failures.
- [ ] Map approved API error codes to safe user messages; do not display raw response bodies or exception text.
- [ ] Add component tests and a browser flow that injects an unexpected server failure and confirms the generic display.

## Acceptance

- UI never shows stack traces, SQL, configuration, or arbitrary server messages.
- Expected field errors remain specific and usable through the agreed error contract.
- Error status handling follows the API contract; the UI does not invent status semantics.

## Sources

- `../../../../spring-petclinic/_reversa_sdd/validated-decisions.md`, SIS-D-03, D-06
- `../../../../spring-petclinic/_reversa_sdd/sistema/requirements.md`, SIS-RF-05
