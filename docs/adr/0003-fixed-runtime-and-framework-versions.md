# ADR 0003: Pin Node.js and primary framework versions

- **Status:** Accepted
- **Date:** 2026-12-18
- **Deciders:** Project owner
- **Supersedes:** None
- **Superseded by:** None

## Context

Reproducible local development, CI, and deployment require known runtime and framework versions. The repository starts as an empty Nx workspace on Nx `24.1.0`; product frameworks will be added when their projects are created.

## Decision

- Pin Node.js to `24.24.0` in `.nvmrc`, `package.json` `engines.node`, CI, and deployment configuration.
- Pin Node.js, React, React DOM, and Express to exact versions. Choose and record exact React, React DOM, and Express versions when the corresponding projects are introduced.
- Pin Nx and its plugins to compatible exact versions. Keep the package manager version in `package.json` and commit the synchronized lockfile.
- Keep `.npmrc` engine enforcement enabled. Changing a primary version requires a superseding ADR and matching manifest, lockfile, runtime pin, and CI/deployment updates.

## Alternatives considered

- Keep semver ranges and rely on the lockfile. Rejected because manifest ranges permit dependency updates when the lockfile is regenerated.
- Pin only a Node major or range. Rejected because contributors and CI need a reproducible exact runtime.
- Install React, Express, and their testing tools before a product project exists. Rejected because this empty workspace should include only harness dependencies until a real project needs them.

## Consequences

- Contributors need Node.js `24.24.0` and npm `11.21.3` before running workspace tasks.
- Updating Node or a primary framework is an explicit compatibility decision, not routine lockfile maintenance.
- The lockfile records resolved transitive dependencies; this ADR pins the named runtime and framework dependencies.

## References

- [Nx Node.js compatibility](https://nx.dev/docs/technologies/node/introduction)
- [Node.js v24 download archive](https://nodejs.org/en/download/archive/v24)
- `.nvmrc`, `.npmrc`, root `package.json`, and `package-lock.json`
