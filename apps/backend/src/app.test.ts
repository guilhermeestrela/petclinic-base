import { describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "./app.js";
import type { BackendConfig } from "./config/env.js";

function baseConfig(overrides: Partial<BackendConfig>): BackendConfig {
  return {
    port: 3000,
    nodeEnv: "test",
    databaseEnabled: false,
    databaseConfigured: false,
    ...overrides,
  };
}

describe("createApp", () => {
  it("mounts /api/v1/healthz under the API base path", async () => {
    const app = createApp(baseConfig({}));

    const res = await request(app).get("/api/v1/healthz");

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: "UP", checks: { process: { status: "UP" } } });
  });

  it("returns 404 with the shared error schema for unknown routes", async () => {
    const app = createApp(baseConfig({}));

    const res = await request(app).get("/api/v1/does-not-exist");

    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: { code: "NOT_FOUND" } });
  });

  it("does not mount routes outside /api/v1", async () => {
    const app = createApp(baseConfig({}));

    const res = await request(app).get("/healthz");

    expect(res.status).toBe(404);
  });

  it("returns 503 for /readyz when the database is not configured", async () => {
    const app = createApp(baseConfig({ databaseConfigured: false }));

    const res = await request(app).get("/api/v1/readyz");

    expect(res.status).toBe(503);
    expect(res.body.status).toBe("DOWN");
  });
});
