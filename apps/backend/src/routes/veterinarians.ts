import { Pool } from "pg";
import type { Request, Response, RequestHandler } from "express";
import { buildErrorResponse } from "../shared/error-schema.js";
import { listVeterinarians } from "../vets/index.js";
import type { BackendConfig } from "../config/env.js";

/**
 * Read handler for the veterinarian directory.
 *
 * Owns the request boundary: validates the page parameter, opens a pooled
 * connection to the application database, runs the read use case, and closes
 * the pool. Data-access failures surface as a stable 500 and never leak SQL,
 * configuration, or stack details.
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

export function handleVeterinarians(config: BackendConfig): RequestHandler {
  return async (req: Request, res: Response): Promise<void> => {
    const page = parsePage(req.query.page as string | undefined);
    if (page === null) {
      res.status(400).json(buildErrorResponse("VALIDATION_FAILED"));
      return;
    }

    if (!config.databaseConfigured) {
      res.status(500).json(buildErrorResponse("INTERNAL_ERROR"));
      return;
    }

    const pool = new Pool({
      connectionString: config.databaseUrl,
      connectionTimeoutMillis: 10_000,
      idleTimeoutMillis: 0,
      max: 1,
    });

    try {
      const result = await listVeterinarians(pool, page);
      res.status(200).json(result);
    } catch {
      // eslint-disable-next-line no-console
      console.error("Veterinarian directory query failed");
      res.status(500).json(buildErrorResponse("INTERNAL_ERROR"));
    } finally {
      await pool.end();
    }
  };
}
