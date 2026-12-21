# Operations 01: Kubernetes delivery

**Status:** Proposed; start after at least one vertical slice runs locally

## Goal

Package the approved React/Express process topology for the confirmed Kubernetes target and connect it to PostgreSQL.

## Dependencies and fixed topology

- React shell, Express shell, PostgreSQL foundation, and at least one implemented feature pair.
- Build one frontend image and one backend image and deploy them as separate Kubernetes Deployments and Services.
- Use an external PostgreSQL service in Kubernetes. Provide its connection URL through a Kubernetes Secret; inject non-secret configuration through ConfigMaps.
- Use `/healthz` for liveness and `/readyz` for readiness. The readiness probe checks PostgreSQL availability.
- Docker Compose is the supported local workflow and provides the local PostgreSQL service.

## Tasks

- [ ] Build the frontend and backend runtime images independently, with environment-based configuration and no embedded secrets.
- [ ] Add one Kubernetes Deployment and Service per application. Load non-secret configuration from ConfigMaps and `DATABASE_URL` from a Secret.
- [ ] Add `/healthz` liveness and `/readyz` readiness probes. Verify readiness fails when PostgreSQL is unavailable without exposing connection details.
- [ ] Document clean Kubernetes deployment and Docker Compose local startup, including PostgreSQL startup and safe reset procedures.

## Acceptance

- Deployment runs the selected frontend/backend topology and connects to PostgreSQL.
- A clean install requires no historical data import.
- Kubernetes probes reflect the approved health contract and do not leak details.
- Application authentication is excluded from the initial scope by decision. This does not claim that network locality provides ACLs or other access controls.
- Docker Compose is the supported local workflow for both applications and PostgreSQL.

## Sources

- `../../../../spring-petclinic/_reversa_sdd/validated-decisions.md`, D-02, D-03, VET-INV-01, SIS-D-04
- `../../../../spring-petclinic/_reversa_sdd/deployment.md`
- `../../../../spring-petclinic/_reversa_sdd/gaps.md`, TARGET-STACK-01 refinements
