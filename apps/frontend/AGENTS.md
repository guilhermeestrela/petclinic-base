# Frontend app guidance

- Keep routing, global setup, and app composition in `src/app`.
- Follow FSD direction: app → pages → widgets → features → entities → shared. Add a layer only when real product behavior needs it.
- Keep widget slices independent and expose their supported APIs from each slice's `index.ts`.
- Use Tailwind CSS v4 utilities for component styling and keep app-wide styles in `src/index.css`.
- Do not add feature routes, API calls, or domain slices until their paired plans define them.
