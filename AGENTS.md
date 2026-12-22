# Repository guidance

This is the Petclinic implementation repository. The sibling `../spring-petclinic` checkout is the legacy source and must remain read-only during work here.

## Workspace and boundaries

- Use npm and the locally installed Nx CLI for workspace discovery and tasks (`npm exec nx ...`). Do not rely on a globally installed Nx.
- Use Nx projects and their public entrypoints. Keep project ownership and dependency boundaries explicit; avoid cross-project relative imports and imports into another project's internal files.
- Use TypeScript for every application in this repository. Keep the React frontend and Express backend as two separate Nx applications with independent entrypoints, build/start targets, and composition roots. Do not combine them into one application or add placeholder applications for unestablished services.
- Keep business logic out of framework entrypoints and UI components. Put code in the layer that owns its responsibility and make dependencies point toward stable, inner abstractions.
- Keep frontend-only code out of backend projects and backend/framework code out of shared domain contracts.
- Share only stable, framework-neutral contracts when necessary. Keep backend domain entities and persistence models within their owning service.
- Do not create placeholder applications or assume backend service boundaries before product requirements and domain analysis establish them.
- Nx is the current workspace harness by repository decision; do not present it as a Reversa-confirmed product requirement. See ADR 0008.

## Frontend architecture

- Organize React code using Feature-Sliced Design: `app` → `pages` → `widgets` → `features` → `entities` → `shared`. A layer may import only from lower layers; slices in the same layer must not depend on one another.
- Keep routing, providers, and global setup in `app`; route composition in `pages`; screen sections in `widgets`; user actions in `features`; domain concepts in `entities`; and generic, domain-independent code in `shared`.
- Expose each slice's supported API through `src/index.ts`. Compose same-layer slices in a higher layer.
- Use one Nx application for the React frontend and Nx libraries for reusable frontend code where appropriate. Inspect the project graph, tags, and module-boundary rules before adding or moving projects; update boundary configuration when ownership changes.

## Backend architecture

- Keep each established service within a bounded context and give it its own composition root and deployment boundary.
- Within a service, dependencies point inward: domain rules are independent; application use cases depend on domain and their own ports; infrastructure and transport adapters implement those ports and depend inward.
- Services must not import another service's implementation or persistence models. Communicate through explicit versioned APIs or events and service-owned adapters.

## Petclinic source of truth

- Use the Spring Petclinic source and `_reversa_sdd/` specifications, contracts, validated decisions, and traceability records to understand legacy behavior and target product requirements.
- Validated target requirements take precedence when they conflict with observed behavior. Keep unresolved product requirements marked as unknown instead of inventing behavior. Engineering choices may be resolved in ADRs and feature plans; label them as repository decisions, not Reversa-confirmed requirements.
- The updated target stack confirms React, Express, PostgreSQL, and Kubernetes. Follow the settled engineering decisions in ADRs and paired feature plans for language, API conventions, persistence access, testing, and deployment.
- Treat the Java/Spring implementation as historical evidence, not as a target architecture.
- Keep engineering decisions in `docs/adr/`. Add a numbered ADR for material architecture, runtime, persistence, integration, or deployment changes; do not silently rewrite accepted decisions.

## Runtime and dependencies

- Use Node.js `24.24.0` from `.nvmrc` and `package.json` `engines`; keep CI and deployment pins aligned.
- Pin Node, React, React DOM, Express, and project dependencies exactly. Use the versions recorded in the feature plans and ADRs; keep the npm version and lockfile synchronized with the root package manifest.
- Add dependencies and Nx plugins only when required by a real project. Keep Nx plugin versions aligned with Nx.

## Working rules

- Read the nearest `AGENTS.md` before changing code. Add scoped guidance when a frontend app, frontend library, or backend service is established.
- Follow the paired plans in `docs/feature-plans/`: keep backend changes in backend plans and frontend changes in frontend plans. Backend plans publish the API contract before the paired UI work begins.
- Keep changes focused and consistent with the target architecture. Explain any narrow boundary exception in the code or task summary.
- When product behavior is introduced, include unit coverage for business rules and important edge cases, plus end-to-end coverage at the user-visible or external boundary. Use the repository's Nx targets and test tools.
- Report changed files and verification performed; do not claim a command passed unless it was run successfully.

## Execution rules

- Once exploration is complete, start implementing immediately.
- After compaction, trust the recorded work state.
- Do not reread reference files unless information is missing or the files have changed.
- Implement one file at a time.
- After creating a file, update the progress checklist.
- If the same action fails twice, change approach or report the blocker.
- Do not repeat completed exploration.
- Follow [`docs/agent-workflow.md`](docs/agent-workflow.md) for source-of-truth order, plan status, contract ownership, implementation logs, and verification reporting.
