# RPI 02: Owner search

**Status:** Proposed

## Research

- Use the validated prefix-search requirements and decisions referenced by the [backend plan](../backend/04-owner-search.md) and [frontend plan](../frontend/03-owner-search.md).
- Confirm API details for page indexing, metadata, and zero, one, or multiple matches while defining the contract. The backend returns data and does not reproduce Spring redirects.
- The shared convention supplies stable validation and unexpected-error codes. Filter persistence between page changes is not required.

## Plan

1. Add the owner search operation, query parameters, response schema, and examples to the OpenAPI contract.
2. Implement normalization of a missing prefix to empty and trimming of supplied outer whitespace, then query five results per page.
3. Publish the contract before adding the frontend search field, result selection, empty state, and paging controls.
4. Verify normalization and paging in focused tests, then exercise zero, one, and multiple-result flows in the browser.

## Implement

- Cover no prefix, whitespace, zero results, one result, multiple results, out-of-range pages, ordering if specified by the contract, and repository failure.
- Open the profile directly for one match. Let the user choose when several matches exist. Do not expose raw API failures.
- Accept when prefix semantics and page behavior match the published contract and each result contains enough information to identify and open its owner.
- Keep detailed tasks and acceptance criteria in the [backend plan](../backend/04-owner-search.md) and [frontend plan](../frontend/03-owner-search.md).
