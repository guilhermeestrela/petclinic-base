import express from "express";
import { createApiRouter } from "./routes/index.js";
import { notFoundHandler, errorHandler } from "./middleware/error-handler.js";
import type { BackendConfig } from "./config/env.js";

/**
 * Composition root for the Express application.
 *
 * Wires configuration, routing, and error handling into an Express app. This
 * is the seam the test suite exercises through Supertest.
 */
export function createApp(config: BackendConfig): express.Express {
  const app = express();

  app.use(express.json());

  app.use("/api/v1", createApiRouter(config));

  app.use(notFoundHandler());
  app.use(errorHandler);

  return app;
}
