# RPI 06: Add pet and pet-type catalog

**Status:** Proposed

## Research

- Review the pet requirements and validated duplicate/date rules linked from the [backend plan](../backend/08-add-pet.md) and [frontend plan](../frontend/07-add-pet.md).
- Confirm catalog and create request/response shapes in OpenAPI. PostgreSQL must enforce case-insensitive duplicate names within one owner, including concurrent requests.
- Pet names are not silently trimmed. Birth date cannot be after today in `America/Sao_Paulo`. No type administration or legacy migration is included.

## Plan

1. Publish pet-type catalog and owner-scoped create operations in OpenAPI.
2. Implement the ordered catalog query and create use case with owner/type checks, date validation, and owner-scoped uniqueness.
3. After contract publication, build a form using server-provided types and the selected owner's route.
4. Verify validation and race behavior against PostgreSQL, then test the create flow in the browser.

## Implement

- Cover valid create, missing or unknown type, missing owner, invalid name/date, same-owner duplicate including a racing duplicate, and same name under another owner.
- Keep entered values and show safe field or duplicate feedback. Successful creation displays the pet in the selected owner's profile.
- Accept when invalid requests do not persist, association always matches the route owner, and only the agreed uniqueness conflict maps to the duplicate error.
- Keep detailed tasks and acceptance criteria in the [backend plan](../backend/08-add-pet.md) and [frontend plan](../frontend/07-add-pet.md).
