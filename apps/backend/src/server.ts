import { createApp } from "./app.js";
import { loadConfig } from "./config/env.js";
import type { BackendConfig } from "./config/env.js";

/**
 * Start the HTTP server: load configuration, build the app, listen, and wire
 * graceful shutdown. Throws {@link ConfigurationError} before binding when
 * required configuration is missing or invalid.
 */
export function start(): void {
  let config: BackendConfig;
  try {
    config = loadConfig();
  } catch (error) {
    if (error instanceof Error) {
      // eslint-disable-next-line no-console
      console.error(`[backend] ${error.message}`);
    }
    process.exit(1);
    return;
  }

  const app = createApp(config);
  const server = app.listen(config.port, () => {
    // eslint-disable-next-line no-console
    console.error(`[backend] listening on port ${config.port}`);
  });

  const shutdown = (signal: string): void => {
    // eslint-disable-next-line no-console
    console.error(`[backend] received ${signal}, shutting down`);
    server.close(() => process.exit(0));
    // Force exit if connections keep the server open.
    setTimeout(() => process.exit(0), 10_000).unref();
  };

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
}
