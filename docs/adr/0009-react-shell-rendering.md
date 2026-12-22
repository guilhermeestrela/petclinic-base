# ADR 0009: Use client-rendered Vite for the React shell

- **Status:** Superseded
- **Date:** 2026-12-19
- **Deciders:** Project owner
- **Supersedes:** None
- **Superseded by:** ADR 0011

## Context

The React shell plan needs a render mode and a runnable workspace project. Shared decisions left the rendering mode and React/Express project split open. No current frontend requirement calls for server rendering, and the paired backend remains a separate plan and deployment concern.

## Decision

- Build the React frontend as a client-rendered Vite application in the `petclinic-web` Nx project.
- Use React Router with only the root shell route until feature plans establish page routes.
- Keep Express in a separate Nx project when its backend shell is implemented; do not couple the React build to server rendering.
- Pin React and React DOM to `19.3.1`, TypeScript to `6.0.3`, and use Vitest `4.1.0` with Testing Library `16.3.3` for React tests. Use Tailwind CSS `4.3.5` through its Vite plugin.
- Use Nx targets for local serving, production build, and shell tests. Keep app ownership tagged as frontend.

## Alternatives considered

- Server-render React through Express. Rejected because no requirement calls for it and it would couple frontend rendering to the backend shell.
- Use a framework with built-in routing and rendering. Rejected because the accepted architecture calls for React and leaves application frameworks open; the smallest React shell needs only a client build and root route.

## Consequences

- The shell is delivered as static client assets and does not make API calls.
- Feature routes can be composed as plans introduce pages and their contracts.
- Express remains independently buildable and its exact version remains open until its project is introduced.

## References

- [ADR 0002: React FSD and Clean Architecture for backend services](0002-application-architecture.md)
- [ADR 0003: Pin Node.js and primary framework versions](0003-fixed-runtime-and-framework-versions.md)
- [ADR 0011: Application toolchain and API conventions](0011-application-toolchain-and-api-conventions.md)
- [Frontend 01: React shell](../feature-plans/frontend/01-react-shell.md)
