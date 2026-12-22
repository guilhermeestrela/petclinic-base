# RPI 05: Edit owner

**Status:** Proposed

## Research

- Review the edit requirements and owner update flow linked from the [backend plan](../backend/07-edit-owner.md) and [frontend plan](../frontend/06-edit-owner.md).
- Depend on the owner profile response and create-owner validation rules. The route owner ID is authoritative; editable contact fields do not include identity.
- Check the agreed missing-owner and field-error shapes in OpenAPI before wiring the form.

## Plan

1. Publish the update request and success, validation, and missing-owner responses in OpenAPI.
2. Load the selected owner by route ID, reuse create-owner validation, and persist only valid contact-field changes.
3. After the contract is ready, prefill the frontend form from the route-selected profile and submit only editable fields.
4. Verify valid and invalid updates and confirm successful navigation returns to the same profile.

## Implement

- Cover valid changes, invalid phone and other fields, missing owner, and a request that attempts to substitute an owner ID.
- Preserve input on validation failure and show safe field-level feedback.
- Accept when only the route-selected owner can be changed and invalid requests make no persisted changes.
- Keep detailed tasks and acceptance criteria in the [backend plan](../backend/07-edit-owner.md) and [frontend plan](../frontend/06-edit-owner.md).
