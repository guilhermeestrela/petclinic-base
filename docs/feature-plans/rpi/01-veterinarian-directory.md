# RPI 01: Veterinarian directory

**Status:** Proposed

## Research

- Start with the validated veterinarian requirements and decisions linked from the [backend plan](../backend/03-veterinarian-directory.md) and [frontend plan](../frontend/02-veterinarian-directory.md).
- Shared decisions already settle five-item pages, deterministic case-insensitive ordering by last name, first name, then stable ID, and empty results as valid. Do not reopen these choices during implementation.
- Confirm how development data will be provisioned. A development fixture may use historical sample data, while production seed data and legacy migration are out of scope.

## Plan

1. After the Express and PostgreSQL foundations, add the list endpoint and schemas/examples to the canonical OpenAPI contract.
2. Implement the read query with the shared ordering and pagination rules. Keep the catalog read-only.
3. Once the contract is published, add a typed frontend client, directory page, specialty display, and five-item navigation.
4. Complete backend boundary checks, frontend component checks, and the paired browser flow.

## Implement

- Cover populated and empty catalogs, page transitions, invalid or out-of-range pages, ordering ties, and data-access failure.
- Show loading, empty, and safe error states. Display an agreed localized label when a veterinarian has no specialties.
- Accept when API and UI follow the published contract, ordering remains deterministic, and no veterinarian mutation controls exist.
- Keep detailed tasks and acceptance criteria in the [backend plan](../backend/03-veterinarian-directory.md) and [frontend plan](../frontend/02-veterinarian-directory.md).
