# Shared implementation decisions

**Status:** Proposed; resolve before starting the affected plan

This plan owns cross-cutting decisions only. Feature request/response fields and UI behavior belong in the paired backend/frontend plans. A decision in one feature must not block unrelated work.

## Decisions needed

- [ ] Choose JavaScript or TypeScript for product code. The workspace TypeScript dependency is tooling, not a validated product-language decision.
- [ ] Select exact React, React DOM, and Express versions. Node.js `24.24.0`, npm `11.21.3`, Nx `24.1.0`, and Tailwind v4 are already repository engineering choices.
- [ ] Confirm React rendering mode and the React/Express project split in the current Nx harness.
- [ ] Choose the API style and shared validation/error conventions. The Spring MVC routes and legacy `/vets` JSON envelope are evidence, not the new API contract.
- [ ] Decide whether API errors carry stable codes or localized text, and how the client locale is conveyed. Default/fallback locale behavior remains in the frontend localization plan.
- [ ] Choose the PostgreSQL client, schema/migration tool, and integration-test database approach. Start with a clean database; historical data import is not required.
- [ ] Select unit, HTTP-boundary, and browser test tooling and Nx targets.
- [ ] Decide whether the Express shell exposes a health endpoint and its contract. Kubernetes probes are planned separately.

## Ready when

- Cross-cutting decisions are recorded in ADRs or contract documents under `docs/`.
- Feature-specific questions remain in their paired plans and do not block unrelated slices.
- No open decision is filled by copying Java/Spring, JPA, Thymeleaf, Maven, or Gradle mechanics.

## Sources

- `../../../spring-petclinic/_reversa_sdd/validated-decisions.md`, `TARGET-STACK-01`, D-02, D-05, D-06
- `../../../spring-petclinic/_reversa_sdd/architecture.md`
- `../adr/0002-application-architecture.md`, `0003-fixed-runtime-and-framework-versions.md`, `0008-confirmed-target-stack.md`
