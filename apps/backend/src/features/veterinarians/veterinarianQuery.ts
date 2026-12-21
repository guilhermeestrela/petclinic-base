import { Pool } from 'pg';

export interface Veterinarian {
  id: number;
  firstName: string;
  lastName: string;
  specialties: string[];
}

export interface VeterinariansPage {
  data: Veterinarian[];
  page: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
}

export interface ListVeterinariansOptions {
  page: number;
  pageSize: number;
}

/**
 * Returns a paginated, case-insensitive alphabetical list of veterinarians.
 *
 * Ordering: last_name (asc), first_name (asc), id (asc).
 * Page is 1-based. Invalid/out-of-range pages resolve to page 1.
 */
export async function listVeterinarians(
  pool: Pool,
  options: ListVeterinariansOptions,
): Promise<VeterinariansPage> {
  const { page, pageSize } = options;

  const resolvedPage = Math.max(1, Math.trunc(page));
  const resolvedPageSize = Math.max(1, Math.trunc(pageSize));

  const [totalResult] = await Promise.all([
    pool.query<{ total_elements: number }>(
      `SELECT COUNT(*)::int AS total_elements FROM vets`,
    ),
  ]);

  const rawTotal = totalResult.rows[0]?.total_elements;
  const totalElements =
    typeof rawTotal === 'string' ? Number(rawTotal) : (rawTotal ?? 0);
  const totalPages =
    resolvedPageSize === 0 ? 0 : Math.ceil(totalElements / resolvedPageSize);

  // Clamp page to the last valid page when out of range.
  const clampedPage =
    totalPages > 0 ? Math.min(resolvedPage, totalPages) : resolvedPage;
  const offset = (clampedPage - 1) * resolvedPageSize;

  const rowsResult = await pool.query<{
    id: number;
    first_name: string;
    last_name: string;
  }>(
    `SELECT id, first_name, last_name
     FROM vets
     ORDER BY LOWER(last_name) ASC,
              LOWER(first_name) ASC,
              id ASC
     LIMIT $1 OFFSET $2`,
    [resolvedPageSize, offset],
  );

  const data: Veterinarian[] = rowsResult.rows.map((row) => ({
    id: row.id,
    firstName: row.first_name,
    lastName: row.last_name,
    specialties: [],
  }));

  return {
    data,
    page: clampedPage,
    pageSize: resolvedPageSize,
    totalElements,
    totalPages,
  };
}
