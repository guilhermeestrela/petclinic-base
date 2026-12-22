# Implementation Log — Backend 01: Express shell

**Feature plan:** `docs/feature-plans/backend/01-express-shell.md`
**Date:** 2026-12-22
**Executor:** OpenCode coding agent

## Scope

Independently runnable TypeScript Express backend Nx app (`apps/backend`) with its own entrypoint, build/start targets, composition root, and `/healthz` + `/readyz` endpoints. No business routes, API responses, or service boundaries invented.

## Changed files

- `apps/backend/src/index.ts` — entrypoint (env load, config validation, graceful shutdown).
- `apps/backend/src/server.ts` — start + SIGTERM/SIGINT handling.
- `apps/backend/src/app.ts` — Express composition root.
- `apps/backend/src/config/env.ts` — validated env config + `ConfigurationError`.
- `apps/backend/src/shared/error-schema.ts`, `src/shared/health.ts` — shared contracts.
- `apps/backend/src/db/check.ts` — pg connectivity check.
- `apps/backend/src/routes/health.ts`, `src/routes/index.ts` — `/api/v1` mount + handlers.
- `apps/backend/src/middleware/error-handler.ts` — 404 + 500 handlers.
- `apps/backend/src/**/*.test.ts` — four test files (config, routes, db, app).
- `apps/backend/vitest.config.ts`, `tsconfig.json`, `tsconfig.build.json`, `project.json`.
- `nx.json` — registered `@nx/vitest` plugin to enable test-target inference.
- `package.json` / `package-lock.json` — added root `vite@8.4.5` so `@nx/vitest` resolves it at graph-build time.

## Decisions / deviations

- `@nx/vitest` provides the `test` target only via `createNodes` inference, not a static executor. Added `"@nx/vitest"` to the `nx.json` `plugins` array and removed the static `test` target from `project.json` so inference creates it from `vitest.config.ts`.
- `@nx/vitest` failed graph-build with `Cannot find package 'vite'`. `vite@8.4.5` was nested under `node_modules/vitest/node_modules`, not hoisted. Added `vite@8.4.5` as a root devDependency (matching the version vitest bundles) so it hoists and resolves.
- `@nx/js:tsc` build requires `main`, `outputPath`, and `tsConfig` inside the build target `options`. Added `main: apps/backend/src/index.ts`, `outputPath: apps/backend/dist`, `outputFileName: index.js`.
- tsconfig `rootDir: ./src` with `outDir: ./dist` emits to `dist/src/`, so the `start` target command is `node dist/src/index.js` with `cwd: apps/backend`.

## Verification

| Command | Result |
|---|---|
| `npx vitest run` (in `apps/backend`) | 4 files, 19 tests passing |
| `npx nx run backend:test --skip-nx-cache` | `Successfully ran target test` |
| `npx nx run backend:build --skip-nx-cache` | `Successfully ran target build` |
| `npx nx run backend:typecheck --skip-nx-cache` | `Successfully ran target typecheck` |
| `npx nx run backend:start` (with `DATABASE_URL` + `PORT=3999`) | Server booted; `GET /api/v1/healthz` → 200 `{status:"UP",checks:{process:{status:"UP"}}}`; `GET /api/v1/readyz` → 503 DOWN (no reachable PG); `GET /api/v1/unknown` → 404 `{"error":{"code":"NOT_FOUND"}}`; graceful `received SIGTERM, shutting down` on stop |
| `npx nx run backend:start` (no `DATABASE_URL`) | Exits with `[backend] DATABASE_URL is required to start the backend.` — no secrets logged |

## Remaining / known issues

None. All four targets pass and all acceptance criteria are met.
