# Implementation Log — Frontend 03: Owner search

**Feature plan:** `docs/feature-plans/frontend/03-owner-search.md`
**Paired backend plan:** `docs/feature-plans/backend/04-owner-search.md`
**Date:** 2026-12-23
**Executor:** OpenCode coding agent

## Scope

`OwnerSearch` widget: a labeled search field that sends the entered last-name prefix to the approved `searchOwners` API, interprets the result count, and routes the user — directly to the profile for one match, or into a selectable, paged list for several. It performs no owner mutation and renders no raw API errors.

## Changed files

- `apps/petclinic-web/src/widgets/owner-search/owner-search.tsx` — widget (search state, result interpretation, single-match navigation, paging).
- `apps/petclinic-web/src/widgets/owner-search/owner-search.test.tsx` — 7 component tests covering every result state and navigation path.
- `docs/feature-plans/frontend/03-owner-search.md` — status set to Complete, tasks checked, verification recorded.

## Decisions / deviations

- **Single-match navigation target.** A single match navigates to `/owners/:id` (e.g. `/owners/1`). The profile page for that route is not yet implemented (backend `backend/05-owner-profile.md` is the next step), so the navigation target is a stubbed route pending the paired profile plan.
- **Row navigation bug fixed.** The list originally wired `onSelect={navigate}`, calling `navigate(owner.id)` with a number. `useNavigate` expects a string path, so the click was a no-op. Added `openOwner(id) => navigate(\`/owners/\${id}\`)` and wired `onSelect={openOwner}`.
- **i18n locale fix.** `formatMessage` was called with `t.locale` (undefined, because `t` is a function), which silently fell back to the default catalog (pt-BR). Destructured `locale` from `useI18n()` and passed it directly.
- **Test router.** Navigation is asserted against a mocked `useNavigate` rather than a real router: `createMemoryRouter` in react-router-dom 7.18.8 ignores an injected `history` and always builds its own, so the injected history was never observable. The mock returns a stable `vi.fn()` so the widget's `navigate` is defined and the three navigation tests assert on it.

## Verification

| Command | Result |
|---|---|
| `node node_modules/vitest/vitest.mjs run src/widgets/owner-search/owner-search.test.tsx --no-color` (in `apps/petclinic-web`) | 7 tests passing |
| `npx tsc --noEmit -p tsconfig.build.json` (in `apps/petclinic-web`) | Clean, exit 0 |

## Remaining / known issues

- The `/owners/:id` profile route is a stub. The single-match navigation fires but lands on a not-yet-implemented page; awaiting backend `backend/05-owner-profile.md`.
