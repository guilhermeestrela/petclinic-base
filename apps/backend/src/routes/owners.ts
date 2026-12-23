import { Pool } from "pg";
import type { Request, Response, RequestHandler } from "express";
import { buildErrorResponse } from "../shared/error-schema.js";
import { searchOwners } from "../owners/index.js";

/**
 * Read handler for the owner search.
 *
 * Owns the request boundary: validates the page parameter, normalizes the
 * last-name prefix, opens a pooled connection to the application database, runs
 * the read use case, and closes the pool. Data-access failures surface as a
 * stable 500 and never leak SQL, configuration, or stack details.
 */

/**
 * Validate the one-based page query parameter.
 *
 * @returns The normalized page index when valid, or `null` when invalid.
 */
function parsePage(requestedPage: string | undefined): number | null {
  if (requestedPage === undefined) {
    return 1;
  }

  if (!/^\d+$/.test(requestedPage)) {
    return null;
  }

  const page = Number(requestedPage);
  if (!Number.isInteger(page) || page <= 0) {
    return null;
  }

  return page;
}

export function handleOwners(): RequestHandler {
  return async (req: Request, res: Response): Promise<void> => {
    const page = parsePage(req.query.page as string | undefined);
    if (page === null) {
      res.status(400).json(buildErrorResponse("VALIDATION_FAILED"));
      return;
    }

    const pool = new Pool();

    try {
      const result = await searchOwners(
        pool,
        req.query.lastNamePrefix as string | undefined,
        page,
      );
      res.status(200).json(result);
    } catch {
      // eslint-disable-next-line no-console
      console.error("Owner search query failed");
      res.status(500).json(buildErrorResponse("INTERNAL_ERROR"));
    } finally {
      await pool.end();
    }
  };
}
