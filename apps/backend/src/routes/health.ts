import type { Request, Response } from "express";
import { checkPostgreSQL } from "../db/check.js";
import { buildHealthStatus } from "../shared/health.js";
import type { BackendConfig } from "../config/env.js";

/**
 * Liveness probe. Returns 200 as soon as the process is running, with no
 * dependency on PostgreSQL or any other service.
 */
export function handleLiveness(_req: Request, res: Response): void {
  const status = buildHealthStatus({
    process: { status: "UP" },
  });
  res.status(200).json(status);
}

/**
 * Readiness probe. Returns 200 when PostgreSQL is reachable and 503 otherwise.
 * Returns 503 when the application is not configured with a database.
 */
export async function handleReadiness(
  req: Request,
  res: Response,
  config: BackendConfig,
): Promise<void> {
  if (!config.databaseConfigured) {
    const status = buildHealthStatus({
      process: { status: "DOWN" },
      database: { status: "DOWN", details: { reason: "DATABASE_URL is not configured" } },
    });
    res.status(503).json(status);
    return;
  }

  const reachable = await checkPostgreSQL(config.databaseUrl!);

  if (!reachable) {
    const status = buildHealthStatus({
      process: { status: "DOWN" },
      database: { status: "DOWN", details: { reason: "database unavailable" } },
    });
    res.status(503).json(status);
    return;
  }

  const status = buildHealthStatus({
    process: { status: "UP" },
    database: { status: "UP" },
  });
  res.status(200).json(status);
}
