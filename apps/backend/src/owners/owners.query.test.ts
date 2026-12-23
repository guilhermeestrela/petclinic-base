import { describe, expect, it, vi } from "vitest";
import { searchOwners, normalizePrefix, clampPage } from "./owners.query.js";
import type { OwnerDatabasePort } from "./owners.repository.js";
import { OWNER_PAGE_SIZE } from "./owner.js";

function fakeDb(
  total: number,
  listRows: unknown[] = [],
): OwnerDatabasePort {
  const query = vi.fn().mockImplementation((text: string) => {
    if (text.includes("COUNT(*)")) {
      return Promise.resolve({ rows: [{ total }], rowCount: 1 });
    }
    return Promise.resolve({ rows: listRows, rowCount: listRows.length });
  });
  const end = vi.fn().mockResolvedValue(undefined);
  return { query, end };
}

describe("searchOwners", () => {
  it("returns a page with the fixed page size and computed totals", async () => {
    const db = fakeDb(3, [
      {
        id: 1,
        firstName: "Ada",
        lastName: "Adams",
        address: "123 Main",
        city: "Jacksonville",
        telephone: "5550000000",
      },
    ]);

    const result = await searchOwners(db, "Ad", 1);

    expect(result).toEqual({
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
      pageSize: OWNER_PAGE_SIZE,
      totalElements: 3,
      totalPages: 1,
    });
  });

  it("treats a missing prefix as an empty prefix that matches every owner", async () => {
    const db = fakeDb(2, [
      {
        id: 1,
        firstName: "Ada",
        lastName: "Adams",
        address: "123 Main",
        city: "Jacksonville",
        telephone: "5550000000",
      },
    ]);

    const result = await searchOwners(db, undefined, 1);

    expect(result.totalElements).toBe(2);
    expect(result.data).toHaveLength(1);
  });

  it("returns an empty result set for a non-matching prefix", async () => {
    const db = fakeDb(0, []);

    const result = await searchOwners(db, "Zzz", 1);

    expect(result).toEqual({
      data: [],
      page: 1,
      pageSize: OWNER_PAGE_SIZE,
      totalElements: 0,
      totalPages: 0,
    });
  });

  it("resolves out-of-range pages to the first page", async () => {
    const db = fakeDb(6, []);

    const huge = await searchOwners(db, "S", 999);

    expect(huge.page).toBe(1);
    expect(huge.totalPages).toBe(2);
  });

  it("treats an empty catalog as a valid result", async () => {
    const db = fakeDb(0, []);

    const result = await searchOwners(db, "", 1);

    expect(result).toEqual({
      data: [],
      page: 1,
      pageSize: OWNER_PAGE_SIZE,
      totalElements: 0,
      totalPages: 0,
    });
  });
});

describe("normalizePrefix", () => {
  it("returns an empty string for a missing prefix", () => {
    expect(normalizePrefix(undefined)).toBe("");
  });

  it("trims outer whitespace from a supplied prefix", () => {
    expect(normalizePrefix("  Silva  ")).toBe("Silva");
  });

  it("preserves inner whitespace", () => {
    expect(normalizePrefix("  de  Sandoval  ")).toBe("de  Sandoval");
  });
});

describe("clampPage", () => {
  it("clamps values below one to one", () => {
    expect(clampPage(0)).toBe(1);
    expect(clampPage(-3)).toBe(1);
  });

  it("floors positive integer pages", () => {
    expect(clampPage(2)).toBe(2);
    expect(clampPage(2.9)).toBe(2);
  });
});
