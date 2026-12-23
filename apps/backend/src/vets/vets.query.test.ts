import { describe, expect, it, vi } from "vitest";
import { listVeterinarians, clampPage } from "./vets.query.js";
import type { VetDatabasePort } from "./vets.repository.js";

function fakeDb(total: number, listRows: unknown[] = []): VetDatabasePort {
  const query = vi.fn().mockImplementation((text: string) => {
    if (text.includes("COUNT(*)")) {
      return Promise.resolve({ rows: [{ total }], rowCount: 1 });
    }
    return Promise.resolve({ rows: listRows, rowCount: listRows.length });
  });
  const end = vi.fn().mockResolvedValue(undefined);
  return { query, end };
}

describe("listVeterinarians", () => {
  it("returns a page with the fixed page size and computed totals", async () => {
    const db = fakeDb(3, [
      {
        id: 1,
        firstName: "Ada",
        lastName: "Adams",
        specialties: ["General"],
      },
    ]);

    const result = await listVeterinarians(db, 1);

    expect(result).toEqual({
      data: [
        {
          id: 1,
          firstName: "Ada",
          lastName: "Adams",
          specialties: ["General"],
        },
      ],
      page: 1,
      pageSize: 5,
      totalElements: 3,
      totalPages: 1,
    });
  });

  it("resolves out-of-range pages to the first page", async () => {
    const db = fakeDb(0);

    const huge = await listVeterinarians(db, 999);
    expect(huge.page).toBe(1);
    expect(huge.totalPages).toBe(0);
  });

  it("treats an empty catalog as a valid result", async () => {
    const db = fakeDb(0);

    const result = await listVeterinarians(db, 1);

    expect(result).toEqual({
      data: [],
      page: 1,
      pageSize: 5,
      totalElements: 0,
      totalPages: 0,
    });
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
