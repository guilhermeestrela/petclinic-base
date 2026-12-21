# Frontend 01: React shell

**Status:** Proposed

## Goal

Create the independently runnable, TypeScript React frontend application that can host the paired feature pages. The backend is a separate TypeScript Express Nx application with its own entrypoint and lifecycle. Render the frontend as a client-side Vite single-page app.

## Frontend dependency pins

Use exact versions in the root npm manifest and keep the lockfile synchronized when implementing this plan:

| Package | Version | Purpose |
| --- | --- | --- |
| `react`, `react-dom` | `19.3.1` | UI runtime |
| `react-router-dom` | `7.18.8` | Client-side routing |
| `vite` | `8.4.4` | Frontend dev server and build |
| `@vitejs/plugin-react` | `6.3.1` | React integration for Vite |
| `@nx/vite` | `24.1.0` | Nx integration for the Vite application |
| `typescript` | `6.0.3` | TypeScript compiler |
| `tailwindcss`, `@tailwindcss/vite` | `4.3.5` | Styling and Vite integration |
| `vitest` | `4.1.0` | Unit/component test runner |
| `@nx/vitest` | `24.1.0` | Nx integration for Vitest |
| `jsdom` | `31.3.0` | Browser-like test environment |
| `@testing-library/react` | `16.3.3` | Component interaction tests |
| `@testing-library/jest-dom` | `8.0.0` | DOM assertions |
| `@playwright/test` | `1.66.1` | Browser end-to-end tests |

The selected `@nx/*` packages must stay aligned with Nx `24.1.0`. Add only packages needed by the actual shell and its test target. These are repository engineering pins, not validated Petclinic product requirements.

## Tasks

- [ ] Create a standalone Nx frontend application using TypeScript, with its own entrypoint, build/start targets, and root layout, as a Vite single-page app.
- [ ] Add the minimal React Router route/navigation structure without Petclinic feature behavior.
- [ ] Add a shell rendering test and document the local start command.

## Acceptance

- The app starts locally and renders a stable empty shell.
- The project follows the repository's FSD layer direction without creating placeholder domain slices.
- Frontend build and start targets run independently of the backend application's targets.
- No API call or feature route is assumed.
- The browser client sends `Accept-Language` using `pt-BR` or `en` and maps stable API error codes to local translations.

## Sources

- `../../adr/0002-application-architecture.md`, `0007-tailwind-for-react-component-styling.md`
