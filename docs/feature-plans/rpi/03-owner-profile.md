# RPI 03: Owner profile

**Status:** Proposed

## Research

- Review the profile requirements, owner/pet/visit flow evidence, and response constraints linked from the [backend plan](../backend/05-owner-profile.md) and [frontend plan](../frontend/04-owner-profile.md).
- Confirm the owner-not-found response in the API contract. The legacy Spring exception does not determine the target status or body.
- The response must be a public API shape and must exclude pets or visits belonging to another owner.

## Plan

1. Define and publish the profile response and missing-owner behavior in OpenAPI.
2. Implement a read-only query for owner fields, pets, and each pet's visits with owner association enforced.
3. Add the frontend route and typed client after the backend contract is ready.
4. Render the owner details and child collections, then add available action links as paired features ship.

## Implement

- Cover an owner with children, an owner with empty child collections, a missing owner, and association boundaries.
- Verify the page groups visits under the correct pet and presents the approved missing-owner state.
- Accept when the profile is read-only, exposes no persistence models, and displays only records belonging to the route-selected owner.
- Keep detailed tasks and acceptance criteria in the [backend plan](../backend/05-owner-profile.md) and [frontend plan](../frontend/04-owner-profile.md).
