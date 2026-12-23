import type { VetDatabasePort } from "./vets.repository.js";
import { fetchVeterinarianPage, totalPages } from "./vets.repository.js";
import {
  VETERINARIAN_PAGE_SIZE,
  type VeterinarianPage,
} from "./veterinarian.js";

/**
 * Read use case for the veterinarian directory.
 *
 * Owns pagination and the page-index contract: the page index is one-based,
 * out-of-range values resolve to the first page, and an empty catalog is a
 * valid result. Data access is delegated to {@link VetDatabasePort}.
 */

/**
 * List one page of veterinarians in the approved alphabetical order.
 *
 * @param db A pooled connection to the application database.
 * @param requestedPage The requested one-based page index.
 * @returns The page of veterinarians.
 */
export async function listVeterinarians(
  db: VetDatabasePort,
  requestedPage: number,
): Promise<VeterinarianPage> {
  const page = clampPage(requestedPage);

  const { data, totalElements } = await fetchVeterinarianPage(
    db,
    page,
    VETERINARIAN_PAGE_SIZE,
  );

  const resolvedPages = totalPages(totalElements, VETERINARIAN_PAGE_SIZE);
  // An out-of-range page beyond the last page resolves to the first page.
  const resolvedPage = page > resolvedPages ? 1 : page;

  return {
    data,
    page: resolvedPage,
    pageSize: VETERINARIAN_PAGE_SIZE,
    totalElements,
    totalPages: resolvedPages,
  };
}

/**
 * Clamp the requested page to the valid lower bound. Values below one (and
 * non-integers) resolve to the first page. The upper bound is resolved once the
 * total page count is known; see {@link listVeterinarians}.
 */
export function clampPage(requestedPage: number): number {
  return requestedPage < 1 ? 1 : Math.floor(requestedPage);
}
