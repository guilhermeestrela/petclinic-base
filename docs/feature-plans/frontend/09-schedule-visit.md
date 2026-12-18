# Frontend 09: Schedule visit form

**Status:** Proposed

## Paired backend plan

`../backend/10-schedule-visit.md`

## Goal

Schedule a visit for the selected pet from the owner's profile.

## Tasks

- [ ] Add a date input defaulted to tomorrow in the `America/Sao_Paulo` business timezone; keep the date editable.
- [ ] Add a required description field with client-side feedback up to 255 characters.
- [ ] Submit under the selected owner/pet route and display server validation errors.
- [ ] Add component tests and a browser flow for valid scheduling, blank/past date, and wrong-owner/missing pet response.

## Acceptance

- Date default is convenience only; server validation remains authoritative for future dates.
- Successful visit appears under the selected pet in the owner profile.
- The form does not offer veterinarian assignment or time-slot conflict behavior.

## Sources

- `../../../../spring-petclinic/_reversa_sdd/responsaveis/requirements.md`, RESP-RF-08/09, RESP-RN-10 through RESP-RN-13, RESP-CA-21 through RESP-CA-24
- `../../../../spring-petclinic/_reversa_sdd/validated-decisions.md`, D-01, D-05
