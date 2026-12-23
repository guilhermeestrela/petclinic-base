import express from "express";
import { describe, expect, it, vi, beforeEach } from "vitest";
import request from "supertest";
import { Pool } from "pg";
import { handleVeterinarians } from "./veterinarians.js";
import type { BackendConfig } from "../config/env.js";

vi.mock("pg", () => ({
  Pool: vi.fn(),
}));

const PoolMock = Pool as unknown as Mock;

function baseConfig(overrides: Partial<BackendConfig>): BackendConfig {
  return {
    port: 3000,
    nodeEnv: "test",
    databaseEnabled: true,
    databaseConfigured: true,
    databaseUrl: "postgres://localhost/db",
    ...overrides,
  };
}

function fakePool(total: number, listRows: unknown[] = []) {
  const query = vi.fn().mockImplementation((text: string) => {
    if (text.includes("COUNT(*)")) {
      return Promise.resolve({ rows: [{ total }], rowCount: 1 });
    }
    return Promise.resolve({ rows: listRows, rowCount: listRows.length });
  });
  const end = vi.fn().mockResolvedValue(undefined);
  // A regular function so the mock is constructable via `new Pool(...)`.
  PoolMock.mockImplementation(function (this: never) {
    return { query, end };
  });
  return { query, end };
}

function appFor(config: BackendConfig): express.Express {
  const router = express.Router();
  router.get("/veterinarians", handleVeterinarians(config));
  const app = express();
  app.use("/api/v1", router);
  return app;
}

describe("handleVeterinarians", () => {
  beforeEach(() => {
    PoolMock.mockReset();
  });

  it("returns 200 with the page data for a valid request", async () => {
    const { end } = fakePool(1, [
      { id: 1, firstName: "Ada", lastName: "Adams", specialties: ["General"] },
    ]);

    const res = await request(appFor(baseConfig({}))).get("/api/v1/veterinarians");

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      data: [
        { id: 1, firstName: "Ada", lastName: "Adams", specialties: ["General"] },
      ],
      page: 1,
      pageSize: 5,
      totalElements: 1,
      totalPages: 1,
    });
    expect(end).toHaveBeenCalledTimes(1);
  });

  it("defaults to page 1 when the page parameter is absent", async () => {
    const { query } = fakePool(0);

    const res = await request(appFor(baseConfig({}))).get("/api/v1/veterinarians");

    expect(res.status).toBe(200);
    expect(query).toHaveBeenCalledWith(
      expect.any(String),
      expect.arrayContaining([0]),
    );
  });

  it("returns 400 for a non-numeric page parameter", async () => {
    const res = await request(appFor(baseConfig({}))).get(
      "/api/v1/veterinarians?page=abc",
    );

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: { code: "VALIDATION_FAILED" } });
  });

  it("returns 400 for a zero page parameter", async () => {
    const res = await request(appFor(baseConfig({}))).get(
      "/api/v1/veterinarians?page=0",
    );

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: { code: "VALIDATION_FAILED" } });
  });

  it("returns 500 with a stable code when data access fails", async () => {
    const query = vi.fn().mockRejectedValue(new Error("connection refused"));
    const end = vi.fn().mockResolvedValue(undefined);
    // A regular function so the mock is constructable via `new Pool(...)`.
    PoolMock.mockImplementation(function (this: never) {
      return { query, end };
    });

    const res = await request(appFor(baseConfig({}))).get("/api/v1/veterinarians");

    expect(res.status).toBe(500);
    expect(res.body).toEqual({ error: { code: "INTERNAL_ERROR" } });
    expect(res.text).not.toMatch(/connection|refused/i);
    expect(end).toHaveBeenCalledTimes(1);
  });

  it("returns 500 when the database is not configured", async () => {
    const res = await request(appFor(baseConfig({ databaseConfigured: false }))).get(
      "/api/v1/veterinarians",
    );

    expect(res.status).toBe(500);
    expect(res.body).toEqual({ error: { code: "INTERNAL_ERROR" } });
  });
});
