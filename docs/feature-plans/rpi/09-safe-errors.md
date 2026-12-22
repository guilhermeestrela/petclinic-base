# RPI 09: Safe errors

**Status:** Proposed

## Research

- Review the safe-error requirements and validated security decisions referenced in the [backend plan](../backend/11-safe-errors.md) and [frontend plan](../frontend/10-safe-errors.md).
- The shared API convention is already settled: validation uses HTTP 400 and stable field codes, missing resources use 404, owner-scoped duplicate pet names use 409, and unexpected failures use 500.
- Public responses must not expose exception, SQL, stack, or configuration details. The frontend translates stable codes into user-facing messages.

## Plan

1. Check that the canonical OpenAPI contract reflects the shared error convention and feature-specific field codes.
2. Implement centralized Express mapping for expected errors and generic handling for unexpected failures, with safe server-side diagnostics.
3. Add the React error boundary and map API codes to localized safe messages.
4. Exercise validation and injected unexpected failures at HTTP and browser boundaries.

## Implement

- Cover validation, missing-resource, duplicate-name, and unexpected failures. Verify sensitive values and internal details do not appear in responses or logs.
- Confirm expected field errors remain actionable and generic rendering failures have a recovery path.
- Accept when backend responses follow the shared convention and no arbitrary response body or exception text is shown to users.
- Keep detailed tasks and acceptance criteria in the [backend plan](../backend/11-safe-errors.md) and [frontend plan](../frontend/10-safe-errors.md).
