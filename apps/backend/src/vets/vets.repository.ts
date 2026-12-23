import type { Veterinarian } from "./veterinarian.js";

/**
 * Data access for the veterinarian catalog.
 *
 * Owns the PostgreSQL query for the read-only directory. Returns domain
 * entities only; the query layer owns pagination and ordering.
 */

const query = `
  SELECT v.id, v.first_name AS "firstName", v.last_name AS "lastName",
         array_agg(s.name ORDER BY s.name) AS specialties
  FROM vets v
  LEFT JOIN vet_specialties vt ON vt.vet_id = v.id
  LEFT JOIN specialties s ON s.id = vt.specialty_id
  GROUP BY v.id
  ORDER BY lower(v.last_name) COLLATE "C", lower(v.first_name) COLLATE "C", v.id
  LIMIT $1 OFFSET $2
`;

const countQuery = "SELECT COUNT(*)::int AS total FROM vets";

/**
 * A pooled connection to the application database.
 */
export interface VetDatabasePort {
  query(text: string, values?: unknown[]): Promise<{ rows: unknown[]; rowCount: number | null }>;
  end(): Promise<void>;
}

/**
 * List one page of veterinarians in the approved alphabetical order.
 *
 * @param db A pooled connection to the application database.
 * @param page One-based page index.
 * @param pageSize Number of rows per page (fixed at five by the contract).
 * @returns The page of veterinarians and the total catalog size.
 */
export async function fetchVeterinarianPage(
  db: VetDatabasePort,
  page: number,
  pageSize: number,
): Promise<{ data: Veterinarian[]; totalElements: number }> {
  const offset = (page - 1) * pageSize;

  const [countResult, listResult] = await Promise.all([
    db.query(countQuery),
    db.query(query, [pageSize, offset]),
  ]);

  const countRow = countResult.rows[0] as { total?: number } | undefined;
  const totalElements = Number(countRow?.total ?? 0);
  const pages = totalPages(totalElements, pageSize);

  // A page beyond the last page resolves to the first page. Re-run the list
  // query with the clamped offset so the returned rows match the reported page;
  // an empty catalog (pages === 0) keeps its empty result set.
  const resolvedPage = page > pages ? 1 : page;
  const rows =
    resolvedPage === page
      ? listResult.rows
      : pages > 0
        ? (await db.query(query, [pageSize, 0])).rows
        : [];

  const data = rows.map((row) => {
    const record = row as {
      id: number;
      firstName: string;
      lastName: string;
      specialties: string[];
    };
    return {
      id: record.id,
      firstName: record.firstName,
      lastName: record.lastName,
      specialties: record.specialties ?? [],
    };
  });

  return { data, totalElements };
}

/**
 * Resolve the number of pages for a total element count.
 */
export function totalPages(totalElements: number, pageSize: number): number {
  if (pageSize <= 0) {
    return 0;
  }
  return Math.ceil(totalElements / pageSize);
}
