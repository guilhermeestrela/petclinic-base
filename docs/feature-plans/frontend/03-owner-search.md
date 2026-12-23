# Frontend 03: Owner search

**Status:** Complete

## Paired backend plan

`../backend/04-owner-search.md`

## Goal

Let users search owners and navigate to the correct profile.

## Tasks

- [x] Add a search field and call the approved owner-search API with the entered last-name prefix.
- [x] Render zero, one, and multiple results: show a no-results state, navigate directly for one match, and show selectable results for several.
- [x] Add five-item paging controls. Do not promise to retain the filter when changing pages.
- [x] Add component tests and a browser flow for the search result states and navigation.

## Acceptance

- Search behavior matches the API contract and validated prefix semantics.
- One result opens the owner profile; multiple results let the user choose.
- Empty results are communicated without displaying raw API errors.

## Sources

- `../../../../spring-petclinic/_reversa_sdd/responsaveis/requirements.md`, RESP-RF-02, RESP-RN-02/03, RESP-CA-03 through RESP-CA-06
- `../../../../spring-petclinic/_reversa_sdd/validated-decisions.md`, RESP-D-07
