# Implementation Log: Veterinarian Directory Feature

## Summary

Implemented the veterinarian directory feature for the Petclinic React/Express frontend, including the API client, domain types, UI components (widget, page, list, card, pagination), i18n translations, Playwright browser tests, and Vite/TypeScript configuration updates.

## Files Created

### Domain & API Layer
- `apps/frontend/src/entities/veterinarian/types.ts` — Veterinarian domain types and pagination shape
- `apps/frontend/src/shared/api/veterinarians.ts` — API client with `fetchVeterinarians(page)` function

### UI Components (Feature-Sliced Design)
- `apps/frontend/src/widgets/veterinarian-directory/VeterinarianDirectory.tsx` — Widget: composes page, reads `initialPage` from URL search params
- `apps/frontend/src/widgets/veterinarian-directory/index.ts` — Barrel export
- `apps/frontend/src/pages/veterinarians/VeterinariansPage.tsx` — Page: renders the widget
- `apps/frontend/src/pages/veterinarians/index.ts` — Barrel export
- `apps/frontend/src/features/veterinarian-list/VeterinarianList.tsx` — Feature: list with loading/empty states, pagination integration
- `apps/frontend/src/features/veterinarian-list/VeterinarianCard.tsx` — Feature: individual card with specialties
- `apps/frontend/src/features/veterinarian-list/Pagination.tsx` — Feature: page navigation with disabled states
- `apps/frontend/src/features/veterinarian-list/index.ts` — Barrel export

### Tests
- `apps/frontend/tests/veterinarians.spec.ts` — Playwright browser tests (9 tests)
- `apps/frontend/src/features/veterinarian-list/Pagination.test.tsx` — Vitest unit test for Pagination component
- `apps/frontend/src/features/veterinarian-list/VeterinarianCard.test.tsx` — Vitest unit test for VeterinarianCard component
- `apps/frontend/src/features/veterinarian-list/VeterinarianList.test.tsx` — Vitest unit test for VeterinarianList component
- `apps/frontend/playwright.config.ts` — Playwright configuration (Vite dev server on port 4200)

### Configuration
- `apps/frontend/tsconfig.json` — Added `@widgets/*`, `@features/*`, `@entities/*` path aliases
- `apps/frontend/vite.config.ts` — Added alias resolution for new paths, excluded test files from vitest transform
- `apps/frontend/src/shared/i18n/locales/en.json` — Added `veterinarians.*` translations (7 keys)
- `apps/frontend/src/shared/i18n/locales/pt-BR.json` — Added `veterinarians.*` translations (7 keys)
- `apps/frontend/src/shared/i18n/index.ts` — Updated to use `with { type: 'json' }` import assertion

### App Integration
- `apps/frontend/src/app/App.tsx` — Added `/veterinarians` route

## Test Results

All 9 Playwright browser tests pass:

| # | Test | Status |
|---|------|--------|
| 1 | displays veterinarians | ✅ |
| 2 | shows loading state | ✅ |
| 3 | shows empty state when no data | ✅ |
| 4 | renders pagination controls | ✅ |
| 5 | displays "No specialties listed" | ✅ |
| 6 | navigates to next page | ✅ |
| 7 | disables previous on first page | ✅ |
| 8 | disables next on last page | ✅ |
| 9 | pagination updates URL query param | ✅ |

## Key Design Decisions

1. **Page-aware API mocking**: The `mockVeterinarians(page)` helper intercepts requests and returns different mock data based on the `?page=` query parameter, enabling realistic pagination testing.
2. **URL-driven pagination**: `VeterinarianDirectory` reads `initialPage` from `useSearchParams()`, and the Pagination component triggers re-fetches via `onPageChange` callback — the URL query param (`?page=N`) is the source of truth.
3. **`useSearchParams()` destructure**: In `react-router-dom` v6, `useSearchParams()` returns a tuple — must destructure as `const [searchParams] = useSearchParams()`.
4. **Feature-Sliced Design**: Entities (types) → Shared (API) → Features (list, card, pagination) → Widgets (directory) → Pages.

## Bugs Fixed During Implementation

1. **`next/navigation` → `react-router-dom`**: Initial import was for Next.js; corrected to `react-router-dom` for the React Router setup.
2. **Counter-based pagination mock**: Replaced `requestCount++` pattern with page-aware `mockVeterinarians(page)` helper for cleaner, more maintainable tests.
3. **Test 5 navigation URL**: Changed from `/veterinarians` to `/veterinarians?page=2` so Michael Sullivan (empty specialties) appears on the rendered page.

---

## Backend Test Fixes (Veterinarian Directory API)

### Summary

Fixed 3 bugs in the backend veterinarian directory feature so all 7 API-boundary tests pass. The `pg` 8.x driver returns `COUNT(*)` as a string, `COLLATE "C"` sorts by byte value (not case-insensitive), and out-of-range pages were not clamped.

### Bugs Fixed

1. **`totalElements` returned as string instead of number**: `pg` 8.x driver returns `COUNT(*)` results as strings. Added `::int` cast in SQL and a defensive `typeof rawTotal === 'string'` guard when casting to `Number()`.

2. **Case-sensitive ordering with `COLLATE "C"`**: `COLLATE "C"` in PostgreSQL sorts by byte value (uppercase before lowercase), which is the opposite of case-insensitive behavior. Replaced with `LOWER(last_name)` for true case-insensitive alphabetical ordering.

3. **Out-of-range pages not clamped**: A request for page 999 with 5 items per page should resolve to the last valid page, not return empty data. Added clamping of `resolvedPage` to `totalPages` (max boundary) before computing SQL `OFFSET`.

### Design Decisions

1. **Simplified query execution**: Replaced `Promise.all` with sequential `count → rows` queries for clarity and to avoid a redundant re-fetch on every request.

2. **Single source of truth for pagination math**: `listVeterinarians` query service now handles all pagination logic (clamping, total calculation, OFFSET) in one place, keeping the router thin.

3. **Defensive type guard**: The `typeof rawTotal === 'string'` check ensures correctness regardless of `pg` driver version changes, without breaking the `totalElements: number` contract.

### Test Results

All 7 backend tests pass:

| # | Test | Status |
|---|------|--------|
| 1 | returns 200 with paginated veterinarian data | ✅ |
| 2 | returns empty data array for empty catalog | ✅ |
| 3 | returns correct totalElements count | ✅ |
| 4 | returns correct totalPages calculation | ✅ |
| 5 | orders by last name alphabetically | ✅ |
| 6 | applies page offset for pagination | ✅ |
| 7 | returns empty data for out-of-range page | ✅ |
