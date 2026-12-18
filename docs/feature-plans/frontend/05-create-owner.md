# Frontend 05: Create owner form

**Status:** Proposed

## Paired backend plan

`../backend/06-create-owner.md`

## Goal

Provide a form for creating an owner and opening the new profile.

## Tasks

- [ ] Add fields for first/last name, address, city, and phone.
- [ ] Add immediate client-side feedback for required fields and length/digit constraints; keep server validation authoritative.
- [ ] Submit through the approved API client, display field errors, and navigate to the returned owner profile on success.
- [ ] Add component tests and a browser flow for valid submission and rejected field data.

## Acceptance

- Required/length rules match the backend contract: names 30 chars, address 255, city 80, phone exactly 10 digits.
- Failed submission keeps entered values and shows errors without exposing internal messages.
- Successful creation opens the new owner profile.

## Sources

- `../../../../spring-petclinic/_reversa_sdd/responsaveis/requirements.md`, RESP-RF-01, RESP-RN-01, RESP-CA-01/02
