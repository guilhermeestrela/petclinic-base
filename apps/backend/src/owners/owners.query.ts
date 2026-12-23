import type { OwnerDatabasePort } from "./owners.repository.js";
import { fetchOwnerPage, totalPages } from "./owners.repository.js";
import {
  OWNER_PAGE_SIZE,
  type OwnerPage,
} from "./owner.js";

/**
 * Read use case for the owner search.
 *
 * Owns prefix normalization, pagination, and the page-index contract: the page
 * index is one-based, out-of-range values resolve to the first page, and an
 * empty (or missing) prefix matches every owner. Data access is delegated to
 * {@link OwnerDatabasePort}.
 */

/**
 * Search one page of owners by last-name prefix.
 *
 * @param db A pooled connection to the application database.
 * @param requestedPrefix The raw last-name prefix (may be missing).
 * @param requestedPage The requested one-based page index.
 * @returns The page of matching owners.
 */
export async function searchOwners(
  db: OwnerDatabasePort,
  requestedPrefix: string | undefined,
  requestedPage: number,
): Promise<OwnerPage> {
  const prefix = normalizePrefix(requestedPrefix);
  const page = clampPage(requestedPage);

  const { data, totalElements } = await fetchOwnerPage(
    db,
    prefix,
    page,
    OWNER_PAGE_SIZE,
  );

  const resolvedPages = totalPages(totalElements, OWNER_PAGE_SIZE);
  // An out-of-range page beyond the last page resolves to the first page.
  const resolvedPage = page > resolvedPages ? 1 : page;

  return {
    data,
    page: resolvedPage,
    pageSize: OWNER_PAGE_SIZE,
    totalElements,
    totalPages: resolvedPages,
  };
}

/**
 * Normalize a raw last-name prefix to the value the query layer expects.
 *
 * A missing value becomes an empty prefix (matches every owner). The supplied
 * value's outer whitespace is trimmed. Inner whitespace is preserved so the
 * prefix matches exactly what the owner stored.
 *
 * @param requestedPrefix The raw query parameter value, or `undefined`.
 * @returns The trimmed prefix, or the empty string when missing.
 */
export function normalizePrefix(requestedPrefix: string | undefined): string {
  if (requestedPrefix === undefined) {
    return "";
  }
  return requestedPrefix.trim();
}

/**
 * Clamp the requested page to the valid lower bound. Values below one (and
 * non-integers) resolve to the first page. The upper bound is resolved once the
 * total page count is known; see {@link searchOwners}.
 */
export function clampPage(requestedPage: number): number {
  return requestedPage < 1 ? 1 : Math.floor(requestedPage);
}
