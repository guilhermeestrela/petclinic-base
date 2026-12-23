# Direct dependency pins

**Status:** Accepted repository engineering choices

This catalog defines the exact direct package versions for the initial workspace. These are engineering pins, not Petclinic product requirements. Package manifests must use the listed versions without ranges. Update this catalog, the affected manifests, and `package-lock.json` together when a version changes. Transitive versions are recorded in the lockfile.

## Runtime and workspace tooling

| Package | Version | Owner |
| --- | --- | --- |
| Node.js | `24.24.0` | Workspace runtime |
| npm | `11.21.3` | Workspace package manager |
| `nx` | `24.1.0` | Workspace tooling |
| `@nx/js` | `24.1.0` | Backend build support |
| `@nx/vite` | `24.1.0` | Frontend build support |
| `@nx/vitest` | `24.1.0` | Test target integration |
| `@nx/workspace` | `24.1.0` | Workspace tooling |
| `typescript` | `6.0.3` | Frontend and backend compiler |

## Frontend

| Package | Version | Owner |
| --- | --- | --- |
| `react` | `19.3.1` | Frontend runtime |
| `react-dom` | `19.3.1` | Frontend runtime |
| `react-router-dom` | `7.18.8` | Frontend routing |
| `vite` | `8.4.4` | Frontend build and development server |
| `@vitejs/plugin-react` | `6.3.1` | Frontend build |
| `tailwindcss` | `4.3.5` | Frontend styling |
| `@tailwindcss/vite` | `4.3.5` | Frontend styling integration |
| `vitest` | `4.1.0` | Unit and component tests |
| `jsdom` | `31.3.0` | Component test environment |
| `@testing-library/react` | `16.3.3` | Component tests |
| `@testing-library/jest-dom` | `7.0.1` | DOM assertions |
| `@testing-library/dom` | `10.4.1` | Testing Library peer dependency |
| `@playwright/test` | `1.66.1` | Browser tests |

## Backend

| Package | Version | Owner |
| --- | --- | --- |
| `express` | `5.3.0` | HTTP server |
| `@types/express` | `5.0.6` | Express declarations |
| `@types/node` | `24.19.5` | Node declarations |
| `pg` | `8.23.1` | PostgreSQL client and pool |
| `@types/pg` | `8.23.1` | PostgreSQL declarations |
| `node-pg-migrate` | `9.0.1` | SQL migrations |
| `supertest` | `7.3.2` | HTTP-boundary tests |
| `@types/supertest` | `7.2.1` | Supertest declarations |
| `vitest` | `4.1.0` | Unit and query tests |

## Ownership and updates

- Keep workspace-wide Nx and TypeScript tooling in the root manifest.
- Keep React runtime and browser-only dependencies in the frontend workspace. Keep Express and PostgreSQL dependencies in the backend workspace.
- Keep package versions exact in each manifest. Do not rely on a root declaration to silently satisfy a workspace's direct dependency.
- Do not add a dependency because an implementation log mentions it. Confirm it is present in the relevant plan and manifest first. For example, the owner-edit log's Zod reference does not establish Zod as a selected dependency.
- Use the manifest and lockfile as the installable record. This catalog explains the accepted pin set and must match them.
