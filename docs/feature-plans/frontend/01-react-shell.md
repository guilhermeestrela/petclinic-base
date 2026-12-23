# Frontend 01: React shell

**Status:** In progress — shell implemented and verified; implementation log added.

## Goal

Create the independently runnable, TypeScript React frontend application that can host the paired feature pages. The backend is a separate TypeScript Express Nx application with its own entrypoint and lifecycle. Render the frontend as a client-side Vite single-page app.

## Dependency pins

Use the exact frontend package versions and workspace ownership in the [dependency pin catalog](../dependency-versions.md). Keep frontend runtime and browser-only packages in the frontend workspace, and synchronize the lockfile with each manifest change. These are repository engineering pins, not validated Petclinic product requirements.

## Tasks

- [x] Create a standalone Nx frontend application using TypeScript, with its own entrypoint, build/start targets, and root layout, as a Vite single-page app.
- [x] Add the minimal React Router route/navigation structure without Petclinic feature behavior.
- [x] Add a shell rendering test and document the local start command.

## Acceptance

- The app starts locally and renders a stable empty shell.
- The project follows the repository's FSD layer direction without creating placeholder domain slices.
- Frontend build and start targets run independently of the backend application's targets.
- No API call or feature route is assumed.
- The browser client sends `Accept-Language` using `pt-BR` or `en` and maps stable API error codes to local translations.

## Sources

- `../../adr/0002-application-architecture.md`, `0007-tailwind-for-react-component-styling.md`
