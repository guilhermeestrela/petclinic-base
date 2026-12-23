import express from "express";
import { describe, expect, it, vi, beforeEach } from "vitest";
import request from "supertest";
import { Pool } from "pg";
import { handleOwners } from "./owners.js";

vi.mock("pg", () => ({
  Pool: vi.fn(),
}));

const PoolMock = Pool as unknown as Mock;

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

function app(): express.Express {
  const router = express.Router();
  router.get("/owners", handleOwners());
  const instance = express();
  instance.use("/api/v1", router);
  return instance;
}

describe("handleOwners", () => {
  beforeEach(() => {
    PoolMock.mockReset();
  });

  it("returns 200 with the page data for a valid request", async () => {
    const { end } = fakePool(1, [
      {
        id: 1,
        firstName: "Ada",
        lastName: "Adams",
        address: "123 Main",
        city: "Jacksonville",
        telephone: "5550000000",
      },
    ]);

    const res = await request(app()).get("/api/v1/owners?lastNamePrefix=Ad");

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      data: [
        {
          id: 1,
          firstName: "Ada",
          lastName: "Adams",
          address: "123 Main",
          city: "Jacksonville",
          telephone: "5550000000",
        },
      ],
      page: 1,
      pageSize: 5,
      totalElements: 1,
      totalPages: 1,
    });
    expect(end).toHaveBeenCalledTimes(1);
  });

  it("defaults to page 1 and an empty prefix when no query parameters are given", async () => {
    const { query } = fakePool(0);

    const res = await request(app()).get("/api/v1/owners");

    expect(res.status).toBe(200);
    expect(query).toHaveBeenCalledWith(
      expect.stringContaining("LIKE"),
      expect.arrayContaining(["%"]),
    );
  });

  it("trims outer whitespace from the supplied prefix before querying", async () => {
    const { query } = fakePool(1, []);

    await request(app()).get("/api/v1/owners?lastNamePrefix=%20Silva%20");

    expect(query).toHaveBeenCalledWith(
      expect.stringContaining("LIKE"),
      expect.arrayContaining(["Silva%"]),
    );
  });

  it("returns 400 for a non-numeric page parameter", async () => {
    fakePool(0);

    const res = await request(app()).get("/api/v1/owners?page=abc");

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: { code: "VALIDATION_FAILED" } });
  });

  it("returns 400 for a zero page parameter", async () => {
    fakePool(0);

    const res = await request(app()).get("/api/v1/owners?page=0");

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: { code: "VALIDATION_FAILED" } });
  });

  it("returns 500 with a stable code when data access fails", async () => {
    const { end, query } = fakePool(1, []);
    query.mockRejectedValue(new Error("connection refused"));

    const res = await request(app()).get("/api/v1/owners?lastNamePrefix=Ad");

    expect(res.status).toBe(500);
    expect(res.body).toEqual({ error: { code: "INTERNAL_ERROR" } });
    expect(res.text).not.toMatch(/connection|refused/i);
    expect(end).toHaveBeenCalledTimes(1);
  });
});
