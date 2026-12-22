# RPI 10: Localization

**Status:** Proposed

## Research

- Use the locale requirements and implementation decisions linked from the [frontend plan](../frontend/11-localization.md) and [shared decisions](../00-shared-decisions.md).
- Shared guidance already resolves Portuguese (Brazil) as the default and fallback, English as the second locale, and explicit preference persistence in `localStorage`. Missing or invalid preferences resolve to `pt-BR`.
- The API receives `Accept-Language: pt-BR` or `Accept-Language: en`. Error and field codes remain stable API values; translated prose belongs in the frontend.

## Plan

1. Establish one frontend translation path and message catalog for the two supported locales.
2. Add translations for navigation, validation, loading and empty states, safe errors, and every shipped feature screen.
3. Add a locale switch that persists an explicit choice and sends the selected locale header on API requests.
4. Keep date presentation aligned with the `America/Sao_Paulo` business timezone where feature rules require it.

## Implement

- Cover both languages, missing and invalid stored preferences, switching and persistence, API locale headers, and representative feature/error messages.
- Verify newly shipped screens use translated text rather than raw API codes or server messages.
- Accept when all shipped UI messages have English and Portuguese (Brazil) translations and the default, fallback, and persistence behavior matches shared decisions.
- Keep detailed tasks and acceptance criteria in the [frontend plan](../frontend/11-localization.md).
