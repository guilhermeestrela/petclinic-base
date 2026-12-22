import type { ErrorRequestHandler, RequestHandler } from "express";
import { buildErrorResponse } from "../shared/error-schema.js";

/**
 * 404 handler for unmatched routes. Emits the shared error schema so unknown
 * endpoints return a stable, untranslated body.
 */
export function notFoundHandler(): RequestHandler {
  return (_req, res) => {
    res.status(404).json(buildErrorResponse("NOT_FOUND"));
  };
}

/**
 * Central error handler. Never surfaces exception, SQL, configuration, or
 * stack details; always returns HTTP 500 with the shared error schema.
 */
export const errorHandler: ErrorRequestHandler = (error, _req, res) => {
  // eslint-disable-next-line no-console
  console.error("Unhandled error:", error);
  res.status(500).json(buildErrorResponse("INTERNAL_ERROR"));
};
