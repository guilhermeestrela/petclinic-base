# Shared implementation decisions

**Status:** Proposed; resolve before starting the affected plan

This plan owns cross-cutting decisions only. Feature request/response fields and UI behavior belong in the paired backend/frontend plans. A decision in one feature must not block unrelated work.

## Decisions needed

- [x] Choose TypeScript for product frontend code; backend language remains open.
- [x] Select React and React DOM `19.3.1`; Express version remains open until its project is introduced. Node.js `24.24.0`, npm `11.21.3`, Nx `24.1.0`, and Tailwind v4 are already repository engineering choices.
- [x] Use client rendering with Vite for React and a separate app project for Express when that app is established. See ADR 0009.
- [ ] Choose the API style and shared validation/error conventions. The Spring MVC routes and legacy `/vets` JSON envelope are evidence, not the new API contract.
- [ ] Decide whether API errors carry stable codes or localized text, and how the client locale is conveyed. Default/fallback locale behavior remains in the frontend localization plan.
- [ ] Choose the PostgreSQL client, schema/migration tool, and integration-test database approach. Start with a clean database; historical data import is not required.
- [ ] Select HTTP-boundary and browser test tooling and Nx targets. The React shell uses Vitest `4.1.0`, Testing Library `16.3.3`, and Nx run targets.
- [ ] Decide whether the Express shell exposes a health endpoint and its contract. Kubernetes probes are planned separately.

## Ready when

- Cross-cutting decisions are recorded in ADRs or contract documents under `docs/`.
- Feature-specific questions remain in their paired plans and do not block unrelated slices.
- No open decision is filled by copying Java/Spring, JPA, Thymeleaf, Maven, or Gradle mechanics.

## Sources

- `../../../spring-petclinic/_reversa_sdd/validated-decisions.md`, `TARGET-STACK-01`, D-02, D-05, D-06
- `../../../spring-petclinic/_reversa_sdd/architecture.md`
- `../adr/0002-application-architecture.md`, `0003-fixed-runtime-and-framework-versions.md`, `0008-confirmed-target-stack.md`
