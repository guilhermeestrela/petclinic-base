# RPI 04: Create owner

**Status:** Proposed

## Research

- Use the owner creation requirements referenced by the [backend plan](../backend/06-create-owner.md) and [frontend plan](../frontend/05-create-owner.md).
- The settled field limits are first and last name 30 characters each, address 255, city 80, and exactly ten phone digits. Do not add trimming, phone formatting, or uniqueness rules without evidence.
- Confirm the created response provides the owner identifier needed by the profile route.

## Plan

1. Publish the create request, successful response, and field-error response in OpenAPI.
2. Implement authoritative backend validation and persistence, returning the identifier for a valid owner.
3. After contract publication, build the typed form, immediate matching client feedback, API submission, and success navigation.
4. Exercise valid creation and rejected input through backend tests and a browser flow.

## Implement

- Verify every field boundary, missing and blank required fields, invalid phone digits, and that invalid input performs no write.
- Preserve entered values after rejection and show field errors. On success, navigate to the returned owner's profile.
- Accept when valid input creates one owner, invalid input creates none, and the UI follows the API response and error codes.
- Keep detailed tasks and acceptance criteria in the [backend plan](../backend/06-create-owner.md) and [frontend plan](../frontend/05-create-owner.md).
