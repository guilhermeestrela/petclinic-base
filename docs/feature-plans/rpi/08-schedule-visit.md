# RPI 08: Schedule visit

**Status:** Proposed

## Research

- Review visit requirements and date decisions linked from the [backend plan](../backend/10-schedule-visit.md) and [frontend plan](../frontend/09-schedule-visit.md).
- Depend on owner profile, add-pet, and PostgreSQL work. Define the date representation in the API contract and validate future dates by the `America/Sao_Paulo` business day.
- A visit requires a nonblank description of at most 255 characters and a pet belonging to the selected owner. No veterinarian assignment or scheduling conflict rule is established.

## Plan

1. Publish the owner/pet-scoped create operation, date representation, and error responses in OpenAPI.
2. Implement use-case and persistence checks for date, description, and owner/pet association.
3. After contract publication, add the form with a convenience default of tomorrow in São Paulo time and an editable date.
4. Verify timezone boundary behavior and the integrated profile update flow.

## Implement

- Cover valid scheduling, null/blank/today/past dates, blank and overlong descriptions, and mismatched or missing owner/pet.
- Confirm invalid data does not persist and a successful visit appears under the selected pet.
- Accept when backend validation remains authoritative and the UI exposes no unsupported assignment or conflict controls.
- Keep detailed tasks and acceptance criteria in the [backend plan](../backend/10-schedule-visit.md) and [frontend plan](../frontend/09-schedule-visit.md).
