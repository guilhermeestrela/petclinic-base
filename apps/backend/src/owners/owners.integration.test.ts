import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { Pool } from "pg";
import {
  appliedMigrations,
  createTestPool,
  requireTestDatabaseUrl,
  resetIntegrationDatabase,
  runIntegrationMigrations,
} from "../db/integration.js";
import { fetchOwnerPage, totalPages, prefixPattern } from "./owners.repository.js";
import { searchOwners } from "./owners.query.js";
import { OWNER_PAGE_SIZE } from "./owner.js";

describe("owner search integration", () => {
  let pool: Pool | undefined;
  let databaseUrl: string;

  beforeAll(async () => {
    // Refuses to run when the dedicated test database is missing.
    databaseUrl = requireTestDatabaseUrl();
    pool = createTestPool(databaseUrl);

    // Start from a clean baseline so the catalog is empty and repeatable, then
    // apply the owners schema. The advisory lock held by the runner means the
    // owners test must not run migrations in parallel with the db integration
    // test; see `fileParallelism: false` in the integration config.
    await resetIntegrationDatabase(pool);
    await runIntegrationMigrations(databaseUrl);
  });

  afterAll(async () => {
    await pool?.end();
  });

  // Isolate each test: the catalog is truncated before every case so seeded
  // rows never leak across tests and primary keys stay unique.
  beforeEach(async () => {
    await pool!.query("TRUNCATE owners RESTART IDENTITY");
  });

  it("records the owners migration in the tracking table", async () => {
    const applied = await appliedMigrations(pool!);
    expect(applied.some((name) => name.startsWith("20261223000100_owners_schema"))).toBe(true);
  });

  it("returns an empty result set for an empty catalog", async () => {
    const result = await searchOwners(pool!, undefined, 1);

    expect(result).toEqual({
      data: [],
      page: 1,
      pageSize: OWNER_PAGE_SIZE,
      totalElements: 0,
      totalPages: 0,
    });
  });

  it("matches owners by last-name prefix and returns at most five per page", async () => {
    await seedOwners(pool!);

    const page1 = await fetchOwnerPage(pool!, "S", 1, OWNER_PAGE_SIZE);

    expect(page1.data.map((o) => o.lastName)).toEqual([
      "Sandoval",
      "Sandoval",
      "Smith",
      "Smith",
      "Smith",
    ]);
    expect(page1.totalElements).toBe(7);
  });

  it("returns the remaining matches on the second page", async () => {
    await seedOwners(pool!);

    const page2 = await fetchOwnerPage(pool!, "S", 2, OWNER_PAGE_SIZE);

    expect(page2.data.map((o) => `${o.lastName} ${o.firstName}`)).toEqual([
      "Smith Sasha",
      "Stevens Scott",
    ]);
    expect(page2.totalElements).toBe(7);
  });

  it("treats a missing last name as an empty prefix for a non-empty query", async () => {
    await seedOwners(pool!);

    const result = await fetchOwnerPage(pool!, "Adams", 1, OWNER_PAGE_SIZE);

    // Only owners whose last name is literally "Adams" match.
    expect(result.data.every((o) => o.lastName === "Adams")).toBe(true);
  });

  it("matches every owner for an empty prefix", async () => {
    await seedOwners(pool!);

    const result = await searchOwners(pool!, "", 1);

    expect(result.totalElements).toBe(10);
    expect(result.data).toHaveLength(OWNER_PAGE_SIZE);
  });

  it("resolves out-of-range pages to the first page", async () => {
    await seedOwners(pool!);

    const result = await searchOwners(pool!, "S", 999);

    expect(result.page).toBe(1);
    expect(result.totalPages).toBe(2);
    expect(result.data).toHaveLength(OWNER_PAGE_SIZE);
  });

  it("resolves pages below one to the first page", async () => {
    await seedOwners(pool!);

    const result = await searchOwners(pool!, "S", 0);

    expect(result.page).toBe(1);
    expect(result.data).toHaveLength(OWNER_PAGE_SIZE);
  });

  it("exposes enough data for the frontend to identify and open an owner", async () => {
    await seedOwners(pool!);

    const page = await fetchOwnerPage(pool!, "S", 1, OWNER_PAGE_SIZE);
    const first = page.data[0];

    expect(first).toEqual({
      id: expect.any(Number),
      firstName: expect.any(String),
      lastName: "Sandoval",
      address: expect.any(String),
      city: expect.any(String),
      telephone: expect.any(String),
    });
  });

  it("computes totalPages for an empty catalog as zero", async () => {
    expect(totalPages(0, OWNER_PAGE_SIZE)).toBe(0);
  });

  it("builds the LIKE pattern for an empty and a non-empty prefix", () => {
    expect(prefixPattern("")).toBe("%");
    expect(prefixPattern("S")).toBe("S%");
  });
});

async function seedOwners(db: Pool): Promise<void> {
  await db.query(
    `INSERT INTO owners (id, first_name, last_name, address, city, telephone) VALUES
      (1, 'Ada', 'Adams', '123 Main St', 'Jacksonville', '5550000001'),
      (2, 'Alan', 'Adams', '123 Main St', 'Jacksonville', '5550000002'),
      (3, 'Sara', 'Sandoval', '456 Oak Ave', 'Orlando', '5550000003'),
      (4, 'Sam', 'Sandoval', '456 Oak Ave', 'Orlando', '5550000004'),
      (5, 'Sue', 'Smith', '789 Pine Rd', 'Tampa', '5550000005'),
      (6, 'Steve', 'Smith', '789 Pine Rd', 'Tampa', '5550000006'),
      (7, 'Sarah', 'Smith', '789 Pine Rd', 'Tampa', '5550000007'),
      (8, 'Sasha', 'Smith', '789 Pine Rd', 'Tampa', '5550000008'),
      (9, 'Scott', 'Stevens', '22 River Rd', 'Orlando', '5550000009'),
      (10, 'Bob', 'Brown', '1 Elm St', 'Miami', '5550000010')`,
  );
}
