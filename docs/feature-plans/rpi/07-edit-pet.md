# RPI 07: Edit pet

**Status:** Proposed

## Research

- Review the pet edit requirements and update flow linked from the [backend plan](../backend/09-edit-pet.md) and [frontend plan](../frontend/08-edit-pet.md).
- Depend on the add-pet contract, catalog, validation, and owner-scoped duplicate policy. Confirm the route shape identifies both owner and pet.
- The pet remains with its current owner. No deletion or owner transfer behavior is part of this feature.

## Plan

1. Publish the owner-scoped update operation and error responses in OpenAPI.
2. Load the pet through the selected owner, reuse add-pet validation, and exclude the current pet from duplicate-name checks.
3. After contract publication, load the pet and type catalog into the form and submit under the owner/pet route.
4. Verify successful edits, duplicate and validation cases, and wrong-owner IDs through API and browser flows.

## Implement

- Cover valid edit, unchanged name, duplicate name, future birth date, unknown type, missing pet, and pet ID belonging to another owner.
- Retain form input when an error occurs and display safe, useful field feedback.
- Accept when only name, birth date, and type change for the selected pet, and invalid updates do not persist.
- Keep detailed tasks and acceptance criteria in the [backend plan](../backend/09-edit-pet.md) and [frontend plan](../frontend/08-edit-pet.md).
