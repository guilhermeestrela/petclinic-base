# ADR 0007: Use Tailwind CSS for React component styling

- **Status:** Accepted
- **Date:** 2026-12-18
- **Deciders:** Project owner
- **Supersedes:** None
- **Superseded by:** None

## Context

The Petclinic frontend will use React, Feature-Sliced Design, and Nx projects as its project-level units. Tailwind CSS v4 provides utility styling and CSS-first design tokens with a Vite integration suited to the selected frontend toolchain.

## Decision

- Use Tailwind CSS v4 to style React components in the Petclinic frontend.
- For React apps built with Vite, use the `@tailwindcss/vite` plugin and import Tailwind from the app's global stylesheet.
- Keep shared visual tokens in the app's CSS-first Tailwind theme. Keep component markup and styling close to the owning FSD slice.
- Include frontend library source directories in Tailwind scanning using `@source` directives, and verify production CSS includes utilities used by those libraries.
- Pin `tailwindcss` and `@tailwindcss/vite` to compatible exact versions in the package manifest and keep the lockfile synchronized.

## Alternatives considered

- Use CSS modules as the target component styling approach. Rejected in favor of a shared utility and token system.
- Use Tailwind v3 configuration. Rejected because the target setup uses Tailwind v4's CSS-first configuration and Vite plugin.

## Consequences

- New Petclinic React components should use Tailwind utilities for layout, spacing, typography, responsive behavior, and interaction states.
- The app stylesheet owns shared theme tokens and must include `@source` entries for workspace libraries that contain component markup.
- Dynamic class construction can prevent Tailwind from discovering utilities; use statically discoverable class names or explicit mappings.
- Tailwind v4 targets modern browsers. Confirm supported browser requirements before implementation if older browsers are required.

## References

- [Tailwind CSS Vite installation](https://tailwindcss.com/docs/installation/using-vite)
- [Nx guidance for Tailwind CSS in React](https://nx.dev/docs/kb/using-tailwind-css-in-react)
- [Tailwind CSS compatibility](https://tailwindcss.com/docs/compatibility)
- [ADR 0002: React FSD and Clean Architecture](0002-application-architecture.md)
