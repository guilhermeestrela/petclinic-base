# Implementation log: React shell

- **Feature plan:** [Frontend 01: React shell](../../feature-plans/frontend/01-react-shell.md)
- **Date:** 2026-12-19
- **Status:** Implemented; local dev-server reachability check was blocked by the execution sandbox

## Steps completed

1. Read the React shell plan, repository guidance, shared implementation decisions, and ADRs 0002, 0003, and 0007.
2. Inspected the Nx workspace and confirmed it had no existing product projects or frontend conventions to extend.
3. Resolved the choices needed to create the app:
   - Client-rendered React with Vite.
   - A separate frontend app project from the planned Express app.
   - TypeScript for frontend product code.
   - React Router with only the root route until feature plans define pages.
   - Exact React, React DOM, TypeScript, Tailwind, Vite, and Vitest package versions recorded in the manifest and ADR 0009.
4. Added the `petclinic-web` Nx app with build, serve, and test targets, frontend ownership tags, and scoped FSD guidance.
5. Added the React entrypoint, root route, navigation, empty main region, and Tailwind global stylesheet. The shell has no feature pages, domain slices, or API calls.
6. Added a render test that checks the navigation, root link, and empty main region.
7. Updated the shared decisions, accepted ADR 0009, marked the feature plan complete, and documented the local start and verification commands in the root README.
8. Updated `package.json` and `package-lock.json` with exact dependencies.

## Changed files

- `apps/petclinic-web/AGENTS.md`
- `apps/petclinic-web/project.json`
- `apps/petclinic-web/index.html`
- `apps/petclinic-web/tsconfig.json`
- `apps/petclinic-web/vite.config.mts`
- `apps/petclinic-web/src/app/App.tsx`
- `apps/petclinic-web/src/app/App.spec.tsx`
- `apps/petclinic-web/src/app/main.tsx`
- `apps/petclinic-web/src/app/styles.css`
- `docs/adr/0009-react-shell-rendering.md`
- `docs/feature-plans/00-shared-decisions.md`
- `docs/feature-plans/frontend/01-react-shell.md`
- `package.json`
- `package-lock.json`
- `README.md`

## Verification

All commands below used Node.js `24.24.0` and npm `11.21.3`.

| Check | Result |
| --- | --- |
| `npm exec nx show projects --json` | Passed; `petclinic-web` was discovered. Nx fell back to in-process plugin loading because the sandbox denied Unix sockets. |
| `npm exec nx run petclinic-web:build --output-style=static` | Passed; production assets were emitted to `dist/apps/petclinic-web`. |
| `npm exec nx run petclinic-web:test --output-style=static` | Passed; 1 test file and 1 test passed. |
| `./node_modules/.bin/tsc --noEmit -p apps/petclinic-web/tsconfig.json` | Passed. |
| `git diff --check` | Passed. |
| `npm exec nx run petclinic-web:serve --output-style=static` | Could not be verified: the sandbox denied binding to `127.0.0.1:5173` with `EPERM`. A follow-up reachability check could not connect to the server. |

## Start locally

```bash
nvm use
npm ci
npm exec nx run petclinic-web:serve
```
