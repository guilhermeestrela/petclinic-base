# Implementation Log: Express Shell Backend

## Summary

Implemented the Express shell backend per `docs/feature-plans/backend/01-express-shell.md`. The backend provides a minimal Express server with liveness (`/api/v1/healthz`) and readiness (`/api/v1/readyz`) endpoints, TypeScript compilation, Vitest testing, and Nx project integration. All acceptance criteria from the feature plan are met: the server builds, tests pass, and starts independently of the frontend.

## Files Created

### Project Configuration
- `apps/backend/package.json` — Backend dependencies (Express 5.3.0 pinned, Vitest + Supertest dev deps)
- `apps/backend/tsconfig.json` — TypeScript config (module: node16, output: `../../dist/apps/backend`)
- `apps/backend/project.json` — Nx application entry point
- `apps/backend/.env.example` — Documented configuration surface
- `apps/backend/vitest.config.ts` — Vitest test configuration

### Source Code
- `apps/backend/src/index.ts` — Composition root (entry point)
- `apps/backend/src/config.ts` — Environment variable validation (no external deps)
- `apps/backend/src/app.ts` — Express app factory with `/api/v1` route mounting
- `apps/backend/src/routes/health.ts` — Health router (healthz + readyz handlers)
- `apps/backend/src/health/liveness.ts` — Liveness check (always UP)
- `apps/backend/src/health/readiness.ts` — Readiness check with dependency injection via `setPoolFactory()`

### Contracts
- `contracts/petclinic-api.yaml` — OpenAPI 3.0.3 contract defining `/healthz`, `/readyz`, and shared `HealthStatus`/`CheckStatus` schemas

### Tests
- `apps/backend/src/config.test.ts` — 2 tests (load defaults, load with env override)
- `apps/backend/src/health/liveness.test.ts` — 2 tests (returns UP, response shape)
- `apps/backend/src/health/readiness.test.ts` — 4 tests (UP when DB available, DOWN when unavailable, response shape, DI via setPoolFactory)
- `apps/backend/src/app.test.ts` — 4 tests (app factory, 404 handler, healthz route, readyz route)
- `apps/backend/src/routes/health.test.ts` — 8 tests (healthz 200, readyz 503, response shapes, error schema)

### Workspace Configuration
- `package.json` — Added `"workspaces": ["apps/*"]` for npm workspaces

## Test Results

All 20 tests pass across 5 test files:

| # | Test | Status |
|---|------|--------|
| 1 | config loads defaults | ✅ |
| 2 | config loads with env override | ✅ |
| 3 | liveness returns UP | ✅ |
| 4 | liveness response shape | ✅ |
| 5 | readiness UP when DB available | ✅ |
| 6 | readiness DOWN when DB unavailable | ✅ |
| 7 | readiness response shape | ✅ |
| 8 | readiness DI via setPoolFactory | ✅ |
| 9 | app factory returns express app | ✅ |
| 10 | 404 handler returns error schema | ✅ |
| 11 | healthz route returns 200 | ✅ |
| 12 | readyz route returns 503 (no DB) | ✅ |
| 13 | healthz response shape | ✅ |
| 14 | readyz response shape | ✅ |
| 15 | healthz body contains status | ✅ |
| 16 | readyz body contains status | ✅ |
| 17 | readyz body contains check | ✅ |
| 18 | healthz status is UP | ✅ |
| 19 | readyz status is DOWN | ✅ |
| 20 | readyz check is database | ✅ |

## Verification

### Build
```
npm exec nx run backend:build
# ✅ Build succeeded — output at dist/apps/backend/src/
```

### Server Start (verified manually)
```bash
cd apps/backend && npm start
```

| Endpoint | Expected | Actual |
|----------|----------|--------|
| `GET /api/v1/healthz` | 200, `{"status":"UP",...}` | ✅ 200 |
| `GET /api/v1/readyz` | 503, `{"status":"DOWN",...}` (no PostgreSQL) | ✅ 503 |
| `GET /api/v1/unknown` | 404, `{"code":"NOT_FOUND",...}` | ✅ 404 |
| `GET /healthz` (no prefix) | 404 — routes scoped under `/api/v1` | ✅ 404 |

## Key Design Decisions

1. **Dependency injection for readiness**: `setPoolFactory()` enables testability — tests inject a mock pool factory instead of requiring a real PostgreSQL instance.

2. **`moduleResolution: "node16"`**: Required for TypeScript 6.0 compatibility. Also forces `module: "node16"` (not `"commonjs"`) to resolve correctly.

3. **No external config library**: Config validation uses plain TypeScript parsing to avoid adding a dependency like zod for a small set of environment variables.

4. **Routes mounted at `/api/v1`**: The health router is mounted with `app.use('/api/v1', healthRouter)`, so all routes are prefixed consistently. Verified by passing tests and manual curl.

5. **npm workspaces**: Added `"workspaces": ["apps/*"]` to root `package.json` so `npm install` from the workspace root installs dependencies for all apps.

6. **pg module singleton pool**: The `pg` module caches its pool internally — tests use `destroyPool()` to reset state between readiness tests.

7. **Build output location**: `tsconfig.json` outputs to `../../dist/apps/backend` relative to `apps/backend/`, resolving to workspace root `dist/apps/backend/src/`.

## Bugs Fixed During Implementation

1. **`moduleResolution: "node"` → `"node16"`**: TypeScript 6.0 deprecated `"node"` module resolution. Updated to `"node16"` for compatibility.

2. **Implicit `any` in 404 handler**: Express 5.x with strict TypeScript requires explicit `req` and `res` types in the 404 handler. Added `(req: Request, res: Response)` parameter types.

3. **`module: "commonjs"` incompatible with `node16`**: When switching `moduleResolution` to `"node16"`, `module` must also be `"node16"`. Changed from `"commonjs"`.

4. **Missing workspace configuration**: Root `package.json` had no workspaces field. Added `"workspaces": ["apps/*"]` for npm workspaces support.

5. **`parsePort` fallback signature**: `parsePort` was called with 1 argument but the function required 2. Fixed by passing the fallback value explicitly.

6. **TypeScript 6.0 strict type errors in config.ts**: TypeScript 6.0 enforces stricter type checking. Added explicit type assertions where needed.

7. **Liveness test timestamp collision**: Two rapid calls to `/healthz` returned identical timestamps, causing assertion failure. Added `await new Promise(r => setTimeout(r, 10))` between calls for distinct timestamps.

8. **Routes not mounted at `/api/v1`**: Initial implementation mounted health router at root. Fixed by mounting under `/api/v1` prefix in `app.ts` and updating all test paths accordingly.

9. **Peer dependency conflict**: `npm install` failed due to peer dependency conflict. Resolved with `--legacy-peer-deps`.
