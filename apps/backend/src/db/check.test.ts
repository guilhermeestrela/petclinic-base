import { describe, expect, it, vi } from "vitest";
import { Pool } from "pg";
import { checkPostgreSQL } from "./check.js";

vi.mock("pg", () => ({
  Pool: vi.fn(),
}));

describe("checkPostgreSQL", () => {
  it("returns true when the query succeeds", async () => {
    const query = vi.fn().mockResolvedValue({ rows: [{ "?column?": 1 }] });
    const end = vi.fn().mockResolvedValue(undefined);
    (Pool as unknown as Mock).mockImplementationOnce(function () {
      return { query, end };
    });

    await expect(checkPostgreSQL("postgres://localhost/db")).resolves.toBe(true);
  });

  it("returns false when the query throws", async () => {
    const query = vi.fn().mockRejectedValue(new Error("connection refused"));
    const end = vi.fn().mockResolvedValue(undefined);
    (Pool as unknown as Mock).mockImplementationOnce(function () {
      return { query, end };
    });

    await expect(checkPostgreSQL("postgres://localhost/db")).resolves.toBe(false);
  });

  it("closes the pool after the check", async () => {
    const query = vi.fn().mockResolvedValue({ rows: [] });
    const end = vi.fn().mockResolvedValue(undefined);
    (Pool as unknown as Mock).mockImplementationOnce(function () {
      return { query, end };
    });

    await checkPostgreSQL("postgres://localhost/db");

    expect(end).toHaveBeenCalledTimes(1);
  });
});
