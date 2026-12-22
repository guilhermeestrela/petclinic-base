/**
 * Environment configuration for the backend application.
 *
 * Configuration is read from environment variables. Missing required values are
 * reported as a structured error without logging any secret material.
 */

export interface BackendConfig {
  /** HTTP port the server binds to. */
  port: number;
  /** Runtime environment name, e.g. "development", "test", "production". */
  nodeEnv: string;
  /** Whether the application is configured to reach PostgreSQL. */
  databaseEnabled: boolean;
  /**
   * Whether the application is configured with a database connection string.
   * Absence of the secret does not log the secret; the flag only reports presence.
   */
  databaseConfigured: boolean;
  /**
   * The database connection string when present. Never logged or returned in
   * responses; callers use {@link databaseConfigured} to decide whether to run.
   */
  databaseUrl?: string;
}

/**
 * Parse environment variables into a validated {@link BackendConfig}.
 * @param source Environment variables to read. Defaults to `process.env`.
 * @throws {ConfigurationError} When a required value is missing or invalid.
 */
export function loadConfig(source: NodeJS.ProcessEnv = process.env): BackendConfig {
  const nodeEnv = source.NODE_ENV ?? "development";

  const port = parsePort(source.PORT);

  const databaseUrl = source.DATABASE_URL;
  const databaseConfigured = typeof databaseUrl === "string" && databaseUrl.length > 0;

  if (!databaseConfigured) {
    throw new ConfigurationError("DATABASE_URL is required to start the backend.");
  }

  return {
    port,
    nodeEnv,
    databaseEnabled: true,
    databaseConfigured,
    databaseUrl,
  };
}

function parsePort(value: string | undefined): number {
  if (value === undefined || value.trim() === "") {
    return 3000;
  }

  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed <= 0 || parsed > 65535) {
    throw new ConfigurationError(
      `PORT must be an integer between 1 and 65535, received "${value}".`,
    );
  }

  return parsed;
}

/**
 * Error raised when required configuration is missing or invalid.
 * The message describes the problem without exposing secrets.
 */
export class ConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ConfigurationError";
  }
}
