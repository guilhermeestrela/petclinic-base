# Frontend 11: English and Portuguese localization

**Status:** Proposed

## Goal

Provide Portuguese and English for every shipped React screen.

## Tasks

- [ ] Use `pt-BR` as default and fallback locale. Use `en` for English. Read persisted preference from `localStorage`; persist a user selection there. Missing or invalid values fall back to `pt-BR`.
- [ ] Add translations for navigation, validation, empty/loading states, and messages on shipped feature screens.
- [ ] Add a language switch using the agreed locale handling and keep date presentation aligned with `America/Sao_Paulo` where required.
- [ ] Add tests for both languages, missing/invalid locale, and switching between languages.

## Acceptance

- Portuguese and English are available on all shipped screens.
- Default/fallback and persistence follow the explicit decision in this plan.
- Every API request sends `Accept-Language: pt-BR` or `Accept-Language: en`; API error codes remain stable and are translated by the frontend.
- No untranslated internal error text or backend exception text reaches the user.

## Sources

- `../../../../spring-petclinic/_reversa_sdd/validated-decisions.md`, SIS-D-02, D-05
- `../../../../spring-petclinic/_reversa_sdd/sistema/requirements.md`, SIS-RF-03
