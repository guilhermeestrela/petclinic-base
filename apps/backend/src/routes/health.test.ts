import { describe, expect, it, vi } from "vitest";
import { RequestHandler } from "express";
import { handleLiveness, handleReadiness } from "./health.js";
import type { BackendConfig } from "../config/env.js";
import type { Request, Response } from "express";

function mockResponse() {
  const state = { status: 200, body: undefined as unknown };
  const res = {
    status(code: number) {
      state.status = code;
      return this;
    },
    json(payload: unknown) {
      state.body = payload;
      return this;
    },
  } as unknown as Response;

  // Expose the live state so assertions read values after the handler runs.
  return { res, state };
}

describe("handleLiveness", () => {
  it("returns 200 with an UP process check", () => {
    const { res, state } = mockResponse();

    handleLiveness({} as Request, res);

    expect(state.status).toBe(200);
    expect(state.body).toEqual({ status: "UP", checks: { process: { status: "UP" } } });
  });
});

describe("handleReadiness", () => {
  it("returns 503 when the database is not configured", async () => {
    const { res, state } = mockResponse();
    const config: BackendConfig = {
      port: 3000,
      nodeEnv: "test",
      databaseEnabled: false,
      databaseConfigured: false,
    };

    await handleReadiness({} as Request, res, config);

    expect(state.status).toBe(503);
    expect((state.body as { status: string }).status).toBe("DOWN");
  });

  it("returns 200 with an UP database check when PostgreSQL is reachable", async () => {
    const { res, state } = mockResponse();
    const config: BackendConfig = {
      port: 3000,
      nodeEnv: "test",
      databaseEnabled: true,
      databaseConfigured: true,
      databaseUrl: "postgres://localhost/db",
    };

    vi.spyOn(await import("../db/check.js"), "checkPostgreSQL").mockResolvedValue(true);

    await handleReadiness({} as Request, res, config);

    expect(state.status).toBe(200);
    expect(state.body).toEqual({
      status: "UP",
      checks: { process: { status: "UP" }, database: { status: "UP" } },
    });
  });

  it("returns 503 with a DOWN database check when PostgreSQL is unreachable", async () => {
    const { res, state } = mockResponse();
    const config: BackendConfig = {
      port: 3000,
      nodeEnv: "test",
      databaseEnabled: true,
      databaseConfigured: true,
      databaseUrl: "postgres://localhost/db",
    };

    vi.spyOn(await import("../db/check.js"), "checkPostgreSQL").mockResolvedValue(false);

    await handleReadiness({} as Request, res, config);

    expect(state.status).toBe(503);
    expect((state.body as { checks: { database: { status: string } } }).checks.database.status).toBe(
      "DOWN",
    );
  });
});

describe("RequestHandler shape", () => {
  it("exposes liveness as an express handler", () => {
    expect(typeof handleLiveness).toBe("function");
    expect(typeof handleReadiness).toBe("function");
    // Readiness is async; the extra parameter is the config seam.
    const handler = handleReadiness as unknown as RequestHandler;
    expect(handler.length).toBeGreaterThanOrEqual(2);
  });
});
