import { Router } from "express";
import { handleLiveness, handleReadiness } from "./health.js";
import { handleVeterinarians } from "./veterinarians.js";
import { handleOwners } from "./owners.js";
import type { BackendConfig } from "../config/env.js";

/**
 * Mount the application's public routes under `/api/v1`.
 *
 * The shell exposes only the shared health endpoints. Business routes are not
 * invented here; future backend feature plans add their own routers.
 */
export function createApiRouter(config: BackendConfig): Router {
  const router = Router();

  router.get("/healthz", handleLiveness);
  router.get("/readyz", (req, res) => handleReadiness(req, res, config));
  router.get("/veterinarians", handleVeterinarians(config));
  router.get("/owners", handleOwners());

  return router;
}
