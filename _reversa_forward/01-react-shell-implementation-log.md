# Implementation Log — Frontend 01: React shell

**Feature plan:** `docs/feature-plans/frontend/01-react-shell.md`
**Date:** 2026-12-22
**Executor:** OpenCode coding agent

## Scope

Independently runnable TypeScript React frontend Nx app (`apps/petclinic-web`) as a Vite single-page app, with its own entrypoint, build/start/dev targets, root layout, minimal React Router navigation, a shell rendering test, and `pt-BR`/`en` localization. No Petclinic business behavior, API calls, or feature routes.

## Changed files

- `apps/petclinic-web/package.json`, `project.json` — manifest + build/start/dev/typecheck/test targets.
- `apps/petclinic-web/tsconfig.json`, `tsconfig.build.json` — `module: ESNext`, `moduleResolution: Bundler`, `jsx: react-jsx`; no `baseUrl`, no `types` array.
- `apps/petclinic-web/vite.config.ts`, `vitest.config.ts` — hand-written (no `@nx/react`/`@nx/vite` generators available).
- `apps/petclinic-web/index.html` — SPA entry, `<html lang="pt-BR">`.
- `apps/petclinic-web/src/main.tsx` — ReactDOM client entry.
- `apps/petclinic-web/src/app/*` — FSD `app` slice: root layout, `React.JSX` router, `app.css`.
- `apps/petclinic-web/src/i18n/*` — `pt-BR`/`en` provider, message catalog, error-code map.
- `apps/petclinic-web/src/pages/*` — FSD `pages` slice: shell, locale selector, route composition.
- `apps/petclinic-web/src/test/setup.ts`, `src/pages/shell.test.tsx` — test setup + shell rendering test.
- `apps/petclinic-web/src/types/css-modules.d.ts` — `declare module "*.css";` (fixes TS2882).
- `apps/petclinic-web/src/**` — relative imports without `.ts`/`.tsx` extensions (Bundler resolution).
- `apps/petclinic-web/node_modules/*` — installed per manifest.

## Decisions / deviations

- `@types/react@19.3.1` declares the `JSX` namespace **inside** `declare namespace React {`, not globally, so bare `JSX.Element` fails (TS2503). Every file that references the type uses `React.JSX.Element` with `import type React from "react"` (default import; `@types/react` uses `export = React`).
- `src/types/css-modules.d.ts` added to satisfy TS2882 on the `import "./app.css"` side-effect import.
- `tsconfig.json` `types` array removed so automatic `@types` loading (including the `JSX` namespace) is not suppressed.
- `jest-dom@8.0.0` requires peer `vitest >=5 <6`, which conflicts with the catalog pin `vitest 4.1.0` (also pinned by the backend). Downgraded to `@testing-library/jest-dom@7.0.1` (vitest peer `>= 0.32`, `@testing-library/dom >=10 <11`), which is compatible with `vitest 4.1.0`, `@testing-library/dom@10.4.1`, and `@testing-library/react@16.3.3`. Catalog updated to match.
- `vite` pinned to `8.4.4` in the frontend manifest and root manifest (was `8.4.5`); lockfile synchronized.

## Verification

| Command | Result |
|---|---|
| `../../node_modules/.bin/tsc --noEmit -p tsconfig.json` (in `apps/petclinic-web`, includes tests) | Clean, exit 0 |
| `../../node_modules/.bin/tsc --noEmit -p tsconfig.build.json` | Clean, exit 0 |
| `./node_modules/.bin/vitest run` | 1 file, 4 tests passing |
| `../../node_modules/.bin/vite build` | Built in 155ms; `dist/index.html` + `assets/index-*.js` (259.9 kB, gzip 82.7 kB) + `assets/index-*.css` (8.53 kB) |
| `../../node_modules/.bin/vite preview --port 3123` + `curl localhost:3123/` | Served SPA; `<html lang="pt-BR">`, `<title>Petclinic>`, bundled assets referenced; port freed after stop |

## Remaining / known issues

- Local `.bin` in `apps/petclinic-web` links only `vitest`; `tsc` and `vite` resolve from the root `.bin`. Run them via `../../node_modules/.bin/...` or through the Nx targets (`npx nx run petclinic-web:build`, etc.). No functional impact.
- `@nx/vitest` test-target inference was not exercised for this app (configs are hand-written, no `nx:run-commands` test target registered). The app's own `vitest` and Nx `typecheck`/`build`/`start` are verified directly.
