# Operations 01: Kubernetes delivery

**Status:** Proposed; start after at least one vertical slice runs locally

## Goal

Package the approved React/Express process topology for the confirmed Kubernetes target and connect it to PostgreSQL.

## Dependencies and open decisions

- React shell, Express shell, PostgreSQL foundation, and at least one implemented feature pair.
- Revisit shared decisions for process topology, image ownership, secret/config injection, and health endpoints/probes.
- Docker for local development remains optional pending a feasibility decision.

## Tasks

- [ ] Build the approved runtime artifacts and image(s), with environment-based configuration and no embedded secrets.
- [ ] Add the minimum Kubernetes workload/service/configuration for the decided process topology.
- [ ] Add readiness/liveness probes only after their health contract is defined; test startup when PostgreSQL is unavailable.
- [ ] Document a clean deployment and local start path. Add Compose or another local Docker workflow only if approved.

## Acceptance

- Deployment runs the selected frontend/backend topology and connects to PostgreSQL.
- A clean install requires no historical data import.
- Kubernetes probes reflect the approved health contract and do not leak details.
- Local-network context is not treated as proof that authentication or other controls are unnecessary.
- Docker local support is either documented as a supported workflow or explicitly left out with rationale.

## Sources

- `../../../../spring-petclinic/_reversa_sdd/validated-decisions.md`, D-02, D-03, VET-INV-01, SIS-D-04
- `../../../../spring-petclinic/_reversa_sdd/deployment.md`
- `../../../../spring-petclinic/_reversa_sdd/gaps.md`, TARGET-STACK-01 refinements
