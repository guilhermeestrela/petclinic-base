# Handoff — Frontend 01: React shell

**Feature plan:** `docs/feature-plans/frontend/01-react-shell.md`
**Status:** In progress
**Date:** 2026-12-22

## Scope

Independently runnable TypeScript React frontend Nx app (`apps/petclinic-web`), Vite SPA, with its own entrypoint, build/start targets, root layout, minimal React Router navigation, a shell rendering test, and `pt-BR`/`en` localization with stable API error-code mapping. No Petclinic feature behavior, no API calls, no placeholder domain slices.

## Decisions relied on

- ADR 0009/0011: client-rendered Vite SPA, React Router, separate from Express.
- ADR 0002: FSD layer direction (`app` → `pages` → `widgets` → `features` → `entities` → `shared`).
- ADR 0007: Tailwind CSS v4 via `@tailwindcss/vite`.
- Shared decisions: default/fallback locale `pt-BR`, support `en`, persist selection in `localStorage`, `Accept-Language` header, stable error codes mapped in frontend.
- Dependency catalog versions (React 19.3.1, react-router-dom 7.18.8, vite 8.4.4, tailwindcss 4.3.5, vitest 4.1.0, testing-library 16.3.3).

## Version discrepancy to resolve

- Catalog pins `vite` `8.4.4`; root `package.json` and lockfile currently have `vite` `8.4.5` (added by backend log for `@nx/vitest` resolution). Need to confirm correct pin and keep manifest/lockfile/catalog aligned.

## Files to create

- `apps/petclinic-web/` — package.json, project.json, tsconfig.json, tsconfig.build.json, vite.config.ts, vitest.config.ts, index.html
- FSD slices: `app` (router, providers, i18n), `pages` (root shell route)
- Tests: shell rendering test

## Next action

Create app config files, then FSD source, then tests, then verify build/start/typecheck/test.
