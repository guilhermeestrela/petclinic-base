import type { Owner } from "./owner.js";

/**
 * Data access for the owner catalog.
 *
 * Owns the PostgreSQL query for the read-only search. Returns domain entities
 * only; the query layer owns normalization, pagination, and ordering.
 *
 * A missing last name is treated as an empty prefix: `COALESCE(last_name, '')`
 * matches the empty-prefix query and never matches a non-empty prefix.
 */

const query = `
  SELECT o.id, o.first_name AS "firstName", o.last_name AS "lastName",
         o.address AS "address", o.city AS "city", o.telephone AS "telephone"
  FROM owners o
  WHERE COALESCE(o.last_name, '') LIKE $1
  ORDER BY o.id
  LIMIT $2 OFFSET $3
`;

const countQuery = "SELECT COUNT(*)::int AS total FROM owners WHERE COALESCE(last_name, '') LIKE $1";

/**
 * A pooled connection to the application database.
 */
export interface OwnerDatabasePort {
  query(text: string, values?: unknown[]): Promise<{ rows: unknown[]; rowCount: number | null }>;
  end(): Promise<void>;
}

/**
 * Build the SQL LIKE pattern for a last-name prefix.
 *
 * An empty prefix matches every row (including a missing last name). A
 * non-empty prefix matches names that start with it.
 *
 * @param prefix The normalized prefix (trimmed, may be empty).
 */
export function prefixPattern(prefix: string): string {
  return prefix === "" ? "%" : prefix + "%";
}

/**
 * List one page of owners matching a last-name prefix.
 *
 * @param db A pooled connection to the application database.
 * @param prefix The normalized last-name prefix.
 * @param page One-based page index.
 * @param pageSize Number of rows per page (fixed at five by the contract).
 * @returns The page of owners and the total match count.
 */
export async function fetchOwnerPage(
  db: OwnerDatabasePort,
  prefix: string,
  page: number,
  pageSize: number,
): Promise<{ data: Owner[]; totalElements: number }> {
  const pattern = prefixPattern(prefix);
  const offset = (page - 1) * pageSize;

  const [countResult, listResult] = await Promise.all([
    db.query(countQuery, [pattern]),
    db.query(query, [pattern, pageSize, offset]),
  ]);

  const countRow = countResult.rows[0] as { total?: number } | undefined;
  const totalElements = Number(countRow?.total ?? 0);
  const pages = totalPages(totalElements, pageSize);

  // A page beyond the last page resolves to the first page. Re-run the list
  // query with the clamped offset so the returned rows match the reported page;
  // an empty result set (pages === 0) keeps its empty result set.
  const resolvedPage = page > pages ? 1 : page;
  const rows =
    resolvedPage === page
      ? listResult.rows
      : pages > 0
        ? (await db.query(query, [pattern, pageSize, 0])).rows
        : [];

  const data = rows.map((row) => {
    const record = row as {
      id: number;
      firstName: string;
      lastName: string;
      address: string;
      city: string;
      telephone: string;
    };
    // `pg` returns BIGINT as a string; the contract requires a JSON integer.
    return {
      id: Number(record.id),
      firstName: record.firstName,
      lastName: record.lastName,
      address: record.address,
      city: record.city,
      telephone: record.telephone,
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
