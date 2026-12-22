# Petclinic feature plans

Each user-visible slice has a separate **backend plan** and **frontend plan**. Backend plans own domain rules, PostgreSQL access, and HTTP contracts. Frontend plans own React UI, client behavior, and browser flows. A frontend plan depends on the paired backend contract; it does not implement server logic. Shared platform and operations plans remain separate.

These are target-side plans for the Petclinic rewrite, grounded in validated Reversa behavior. They do not copy Spring classes, routes, database mappings, or the old implementation task order. Legacy `_reversa_sdd/*/tasks.md` files are evidence, not ready-to-run coding-agent tasks.

For a concise Research, Plan, Implement handoff for each user-facing feature pair, see the [RPI briefs](rpi/README.md). The paired plans below remain the detailed implementation checklists.

## Execution order

1. Resolve relevant items in [shared decisions](00-shared-decisions.md).
2. Build the [Express shell](backend/01-express-shell.md), [React shell](frontend/01-react-shell.md), and then the [PostgreSQL foundation](backend/02-postgresql-foundation.md). The two shells can proceed in parallel after the shared decisions.
3. Take one feature pair at a time. Finish the backend plan and publish/confirm its contract before starting the paired frontend plan.
4. Run the pair's browser end-to-end flow after both sides are complete; the frontend plan owns that integrated check.
5. Do [Kubernetes delivery](operations/01-kubernetes-delivery.md) after at least one vertical slice runs locally.

## Backend/frontend feature pairs

| Feature | Backend implementation | Frontend implementation | Notes |
| --- | --- | --- | --- |
| Veterinarian directory | [Backend](backend/03-veterinarian-directory.md) | [Frontend](frontend/02-veterinarian-directory.md) | Five-item pages; last name, first name, stable ID |
| Owner search | [Backend](backend/04-owner-search.md) | [Frontend](frontend/03-owner-search.md) | Prefix search, five-item pages |
| Owner profile | [Backend](backend/05-owner-profile.md) | [Frontend](frontend/04-owner-profile.md) | Owner, pets, and visits |
| Create owner | [Backend](backend/06-create-owner.md) | [Frontend](frontend/05-create-owner.md) | Field validation and form |
| Edit owner | [Backend](backend/07-edit-owner.md) | [Frontend](frontend/06-edit-owner.md) | Route-owned identity |
| Add pet and type catalog | [Backend](backend/08-add-pet.md) | [Frontend](frontend/07-add-pet.md) | Type catalog, owner association, duplicate rule |
| Edit pet | [Backend](backend/09-edit-pet.md) | [Frontend](frontend/08-edit-pet.md) | Same-owner duplicate handling |
| Schedule visit | [Backend](backend/10-schedule-visit.md) | [Frontend](frontend/09-schedule-visit.md) | Future dates in São Paulo timezone |
| Safe errors | [Backend](backend/11-safe-errors.md) | [Frontend](frontend/10-safe-errors.md) | Generic user-facing failures |
| Localization | API locale convention in [shared decisions](00-shared-decisions.md) | [Frontend](frontend/11-localization.md) | Portuguese and English |

## Shared and platform plans

- [Shared implementation decisions](00-shared-decisions.md)
- [Express shell](backend/01-express-shell.md)
- [React shell](frontend/01-react-shell.md)
- [PostgreSQL foundation](backend/02-postgresql-foundation.md)
- [Kubernetes delivery](operations/01-kubernetes-delivery.md)

## Agent handoff rules

- Read both plans for the assigned feature, but edit only the side assigned to you.
- Backend agents update [`contracts/petclinic-api.yaml`](../contracts/petclinic-api.yaml) with endpoint schemas and examples before paired frontend work starts.
- Frontend agents consume that contract. Client checks improve usability; backend validation remains authoritative.
- Include focused unit tests on each side, HTTP-boundary tests in backend plans, and the integrated browser flow in frontend plans.
- Use the settled shared decisions. Do not copy legacy API status/body or assume legacy data must be migrated. There is no authentication in the initial scope; no additional backend service boundaries are established.
- Update the plan status and report the exact verification run after implementation.
- Use these status meanings consistently: `Proposed` means not started, `In progress` means work has started, `Implemented` means code is present but acceptance verification is incomplete, `Verified` means acceptance checks passed, and `Blocked` means a named dependency prevents progress.
- Keep implementation notes in `_reversa_forward/<feature>-implementation-log.md` using the [implementation log template](implementation-log-template.md). The template captures exact commands and results, plan deviations, and the evidence for any baseline failure claim.
