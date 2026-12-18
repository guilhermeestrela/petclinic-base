# Petclinic

A new implementation of Spring Petclinic. The updated Reversa target stack confirms React, Express, PostgreSQL, and Kubernetes. This repository uses Nx as its workspace harness; Reversa leaves workspace organization and several implementation details open. See [`docs/adr/`](docs/adr/) for the distinction between product decisions and engineering choices.

The legacy source of truth is the sibling checkout `../spring-petclinic`, especially its `_reversa_sdd/` directory. Keep that repository read-only. Engineering decisions for this repository live in [`docs/adr/`](docs/adr/).

## Requirements

- Node.js `24.24.0` (`nvm use` reads `.nvmrc`)
- npm `11.21.3`

## Workspace commands

```bash
nvm use
npm ci
npm exec nx show projects --json
npm exec nx graph
```

The workspace currently has no product projects. Add real Petclinic applications and libraries with Nx generators when their behavior and ownership are defined; add lint, typecheck, build, unit, and end-to-end commands as those projects expose the corresponding targets.

The proposed implementation slices are tracked in [`docs/feature-plans/`](docs/feature-plans/README.md), with backend and frontend plans separated for each feature.
