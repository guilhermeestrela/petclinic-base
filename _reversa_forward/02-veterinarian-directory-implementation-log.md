# Implementation Log — Frontend 02: Veterinarian directory

**Feature plan:** `docs/feature-plans/frontend/02-veterinarian-directory.md`
**Date:** 2026-12-23
**Executor:** OpenCode coding agent

## Scope

Frontend-only veterinarian directory widget in `apps/petclinic-web`: a typed client for the approved list query/response, a `VeterinarianDirectory` widget with five-item paging and loading/empty/error states, `pt-BR`/`en` localization, page + routing wiring, and Vitest component tests. No browser flow against the paired backend (blocked).

## Changed files

- `apps/petclinic-web/src/entities/veterinarian/veterinarian.ts`, `index.ts` — `Veterinarian`, `VeterinarianPage`, `VETERINARIAN_PAGE_SIZE = 5` (approved contract shape; not the legacy JAXB envelope).
- `apps/petclinic-web/src/entities/veterinarian/veterinarians.ts` — `listVeterinarians(page)` typed client.
- `apps/petclinic-web/src/shared/api/client.ts`, `index.ts` — `ApiError`, `API_BASE_PATH`, `fetchApi`.
- `apps/petclinic-web/src/widgets/veterinarian-directory/veterinarian-directory.tsx`, `index.ts` — widget: name/specialty rows, paging controls, state machine.
- `apps/petclinic-web/src/widgets/veterinarian-directory/veterinarian-directory.test.tsx` — 6 component tests.
- `apps/petclinic-web/src/i18n/messages.ts` — `directory.*` keys (pt-BR + en) + `formatMessage`.
- `apps/petclinic-web/src/pages/veterinarians.tsx` — directory page.
- `apps/petclinic-web/src/app/shell-routes.tsx` — `/veterinarians` route.
- `apps/petclinic-web/src/app/shell.tsx` — nav link to the directory.
- `docs/feature-plans/frontend/02-veterinarian-directory.md` — status updated; browser flow marked blocked.

## Decisions / deviations

- **No `@testing-library/user-event`.** It is not installed (only `@testing-library/dom`, `@testing-library/react`, `@testing-library/jest-dom`). Per the exact-pin repo rule, adding it was not warranted; tests use `fireEvent` from `@testing-library/react` instead.
- **Paging boundary.** `fireEvent.click` on a removed node fails after React re-renders; the next-page test re-queries the `Next` button after each click.
- **Name rendering.** The name is `firstName lastName` split across text nodes inside one span, so the ordering test matches by full normalized text rather than a single text node.
- **`previous` disabled on page 1** is correct behavior; the test asserts `Next` is enabled and `Previous` disabled on page 1, and `Next` disabled at the last page.
- **Empty state** key is `"Nada por aqui ainda."` (trailing period); the test matches the full string.

## Verification

| Command | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.build.json` (in `apps/petclinic-web`) | Clean, exit 0 |
| `npm exec nx run petclinic-web:test` | 1 task succeeded; 2 files, 10 tests passing |
| `npx vitest run` (in `apps/petclinic-web`) | 2 files, 10 tests passing (6 directory tests + shell) |

## Remaining / known issues

- **Browser flow blocked.** The paired Express `/veterinarians` route is not implemented and no `TEST_DATABASE_URL`/Postgres is available locally, so the end-to-end browser flow could not run. Component tests cover ordering and page transitions via a mocked client.
