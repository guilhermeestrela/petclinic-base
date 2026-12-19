# Petclinic web app guidance

- Keep routing, providers, and global setup in `src/app`.
- Follow FSD direction: app → pages → widgets → features → entities → shared.
- Add a layer or slice only when the product plan establishes its responsibility; expose slice APIs through `src/index.ts` when a slice is introduced.
- Keep the shell independent from backend contracts until a paired backend plan publishes them.
- Use Tailwind CSS v4 utilities and the app theme for styling.
