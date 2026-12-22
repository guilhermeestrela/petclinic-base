# Research, Plan, Implement briefs

These briefs turn the proposed user-facing feature pairs into focused development handoffs. Each brief summarizes the evidence to check, the implementation order, and the acceptance boundary. The paired backend and frontend plans remain the detailed task lists and sources of truth.

Implement backend work first and publish its OpenAPI contract before starting the paired frontend work. Apply the shared decisions in [`../00-shared-decisions.md`](../00-shared-decisions.md), including the resolved locale behavior and veterinarian ordering. Do not reopen those decisions unless new evidence requires a plan update.

## Feature briefs

| Feature | Brief | Backend plan | Frontend plan |
| --- | --- | --- | --- |
| Veterinarian directory | [RPI 01](01-veterinarian-directory.md) | [Backend 03](../backend/03-veterinarian-directory.md) | [Frontend 02](../frontend/02-veterinarian-directory.md) |
| Owner search | [RPI 02](02-owner-search.md) | [Backend 04](../backend/04-owner-search.md) | [Frontend 03](../frontend/03-owner-search.md) |
| Owner profile | [RPI 03](03-owner-profile.md) | [Backend 05](../backend/05-owner-profile.md) | [Frontend 04](../frontend/04-owner-profile.md) |
| Create owner | [RPI 04](04-create-owner.md) | [Backend 06](../backend/06-create-owner.md) | [Frontend 05](../frontend/05-create-owner.md) |
| Edit owner | [RPI 05](05-edit-owner.md) | [Backend 07](../backend/07-edit-owner.md) | [Frontend 06](../frontend/06-edit-owner.md) |
| Add pet and type catalog | [RPI 06](06-add-pet.md) | [Backend 08](../backend/08-add-pet.md) | [Frontend 07](../frontend/07-add-pet.md) |
| Edit pet | [RPI 07](07-edit-pet.md) | [Backend 09](../backend/09-edit-pet.md) | [Frontend 08](../frontend/08-edit-pet.md) |
| Schedule visit | [RPI 08](08-schedule-visit.md) | [Backend 10](../backend/10-schedule-visit.md) | [Frontend 09](../frontend/09-schedule-visit.md) |
| Safe errors | [RPI 09](09-safe-errors.md) | [Backend 11](../backend/11-safe-errors.md) | [Frontend 10](../frontend/10-safe-errors.md) |
| Localization | [RPI 10](10-localization.md) | Shared API locale convention | [Frontend 11](../frontend/11-localization.md) |

## Preparation checklist

- [x] Read the feature-plan workflow and shared implementation decisions.
- [x] Read all paired plans and identify decisions already settled in shared guidance.
- [x] Write RPI 01 veterinarian directory.
- [x] Write RPI 02 owner search.
- [x] Write RPI 03 owner profile.
- [x] Write RPI 04 create owner.
- [x] Write RPI 05 edit owner.
- [x] Write RPI 06 add pet and type catalog.
- [x] Write RPI 07 edit pet.
- [x] Write RPI 08 schedule visit.
- [x] Write RPI 09 safe errors.
- [x] Write RPI 10 localization.
- [x] Link this RPI index from the feature-plan index and review cross-links.
