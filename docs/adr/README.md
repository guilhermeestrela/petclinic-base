# Architecture Decision Records

These records document target engineering choices for the Petclinic implementation. The sibling `../../../spring-petclinic/_reversa_sdd/` checkout remains the source for legacy observations and validated product requirements.

## Rules

- Write an ADR when choosing or materially changing architecture, service boundaries, framework/runtime versions, persistence, integration contracts, deployment topology, or another choice that constrains future work.
- Use the next number after the highest recorded ADR and a short, stable filename. Gaps are valid and must not be filled with invented records. Never reuse a number or delete an accepted ADR.
- Treat this index as the current list of records. ADR numbers remain permanent when branch histories are combined; resolve collisions by preserving the older record and assigning the later decision the next available number.
- Keep the decision concise and include context, alternatives considered, consequences, and evidence or source references.
- Use `Proposed` while a decision is under review, `Accepted` when adopted, `Superseded` when a later ADR replaces it, and `Rejected` when declined.
- When replacing an accepted decision, create a new ADR that links to the old one and mark the old record `Superseded`. Preserve its contents as history.
- Update the root `AGENTS.md` or relevant scoped instructions when a decision creates a rule contributors must follow.
- Keep product requirements and legacy observations in the Reversa source artifacts. Link to those artifacts instead of copying large specifications here.

## Index

| ADR | Decision | Status |
| --- | --- | --- |
| [0001](0001-petclinic-recreation-source-of-truth.md) | Use Spring Petclinic and Reversa records as product sources | Accepted |
| [0002](0002-application-architecture.md) | Use React FSD and Clean Architecture for backend services | Accepted |
| [0003](0003-fixed-runtime-and-framework-versions.md) | Pin Node.js and primary framework versions | Accepted |
| [0007](0007-tailwind-for-react-component-styling.md) | Use Tailwind CSS for React component styling | Accepted |
| [0008](0008-confirmed-target-stack.md) | Record the confirmed Petclinic product stack and open implementation details | Accepted |
| [0009](0009-react-shell-rendering.md) | Use client-rendered Vite for the React shell | Superseded |
| [0010](0010-typescript-and-application-split.md) | Use TypeScript and separate frontend and backend applications | Accepted |
| [0011](0011-application-toolchain-and-api-conventions.md) | Set application toolchain and API conventions | Accepted |
| [0012](0012-canonical-openapi-contract.md) | Keep one canonical OpenAPI contract | Accepted |

Start new records from [template.md](template.md).
