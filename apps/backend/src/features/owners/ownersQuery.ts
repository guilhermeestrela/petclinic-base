import { Pool, QueryResult } from 'pg';
import { OwnerPage, OwnerSummary, PaginationMeta } from './types.js';

const PAGE_SIZE = 5;

interface OwnerRow {
  id: number;
  first_name: string;
  last_name: string;
  address: string;
  city: string;
  telephone: string;
}

function toOwnerSummary(row: OwnerRow): OwnerSummary {
  return {
    id: row.id,
    firstName: row.first_name,
    lastName: row.last_name,
    address: row.address,
    city: row.city,
    telephone: row.telephone,
  };
}

function toOwnerPage(rows: OwnerRow[], page: number, total: number): OwnerPage {
  const totalPages = total === 0 ? 1 : Math.ceil(total / PAGE_SIZE);
  const meta: PaginationMeta = {
    page,
    pageSize: PAGE_SIZE,
    totalPages,
    totalItems: total,
  };

  return {
    data: rows.map(toOwnerSummary),
    meta,
  };
}

export async function searchByLastNamePrefix(
  pool: Pool,
  lastNamePrefix: string,
  page: number
): Promise<OwnerPage> {
  const offset = (page - 1) * PAGE_SIZE;

  const countQuery = `
    SELECT COUNT(*) AS total
    FROM owners
    WHERE last_name ILIKE $1
  `;
  const countResult: QueryResult<{ total: string }> = await pool.query(
    countQuery,
    [`${lastNamePrefix}%`]
  );
  const total = parseInt(countResult.rows[0].total, 10);

  const dataQuery = `
    SELECT id, first_name, last_name, address, city, telephone
    FROM owners
    WHERE last_name ILIKE $1
    ORDER BY last_name, first_name, id
    LIMIT $2 OFFSET $3
  `;
  const dataResult: QueryResult<OwnerRow> = await pool.query(
    dataQuery,
    [`${lastNamePrefix}%`, PAGE_SIZE, offset]
  );

  return toOwnerPage(dataResult.rows, page, total);
}
