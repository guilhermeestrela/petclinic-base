import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { Pool } from "pg";
import {
  appliedMigrations,
  createTestPool,
  requireTestDatabaseUrl,
  resetIntegrationDatabase,
  runIntegrationMigrations,
} from "../db/integration.js";
import { fetchVeterinarianPage, totalPages } from "./vets.repository.js";
import { listVeterinarians } from "./vets.query.js";
import { VETERINARIAN_PAGE_SIZE } from "./veterinarian.js";

describe("vets directory integration", () => {
  let pool: Pool | undefined;
  let databaseUrl: string;

  beforeAll(async () => {
    // Refuses to run when the dedicated test database is missing.
    databaseUrl = requireTestDatabaseUrl();
    pool = createTestPool(databaseUrl);

    // Start from a clean baseline so the catalog is empty and repeatable, then
    // apply the vets schema. The advisory lock held by the runner means the
    // vets test must not run migrations in parallel with the db integration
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
    await pool!.query("TRUNCATE vets, vet_specialties, specialties RESTART IDENTITY");
  });

  it("records the vets migration in the tracking table", async () => {
    const applied = await appliedMigrations(pool!);
    expect(applied.some((name) => name.startsWith("20261223000000_vets_schema"))).toBe(true);
  });

  it("returns an empty catalog as a valid result", async () => {
    const result = await listVeterinarians(pool!, 1);

    expect(result).toEqual({
      data: [],
      page: 1,
      pageSize: VETERINARIAN_PAGE_SIZE,
      totalElements: 0,
      totalPages: 0,
    });
  });

  it("orders alphabetically by last name, then first name, per page", async () => {
    await seedCatalog(pool!);

    const page1 = await fetchVeterinarianPage(pool!, 1, VETERINARIAN_PAGE_SIZE);

    expect(page1.data.map((v) => `${v.lastName} ${v.firstName}`)).toEqual([
      "Adams Ada",
      "Adams Alan",
      "Brown Barbra",
      "Evans Ervin",
      "Evans Evan",
    ]);
    expect(page1.totalElements).toBe(6);
  });

  it("returns the remaining rows on the second page", async () => {
    await seedCatalog(pool!);

    const page2 = await fetchVeterinarianPage(pool!, 2, VETERINARIAN_PAGE_SIZE);

    expect(page2.data.map((v) => `${v.lastName} ${v.firstName}`)).toEqual(["Finn Finn"]);
    expect(page2.totalElements).toBe(6);
  });

  it("resolves out-of-range pages to the first page", async () => {
    await seedCatalog(pool!);

    const result = await listVeterinarians(pool!, 999);

    expect(result.page).toBe(1);
    expect(result.totalPages).toBe(2);
    expect(result.data).toHaveLength(5);
  });

  it("resolves pages below one to the first page", async () => {
    await seedCatalog(pool!);

    const result = await listVeterinarians(pool!, 0);

    expect(result.page).toBe(1);
    expect(result.data).toHaveLength(5);
  });

  it("exposes specialties sorted alphabetically", async () => {
    await seedCatalog(pool!);

    const page = await fetchVeterinarianPage(pool!, 1, VETERINARIAN_PAGE_SIZE);
    const first = page.data[0];

    expect(first.specialties).toEqual(["General"]);
  });

  it("computes totalPages for an empty catalog as zero", async () => {
    expect(totalPages(0, VETERINARIAN_PAGE_SIZE)).toBe(0);
  });
});

async function seedCatalog(db: Pool): Promise<void> {
  await db.query(
    `INSERT INTO vets (id, first_name, last_name) VALUES
      (1, 'Ada', 'Adams'),
      (2, 'Alan', 'Adams'),
      (3, 'Barbra', 'Brown'),
      (4, 'Evan', 'Evans'),
      (5, 'Ervin', 'Evans'),
      (6, 'Finn', 'Finn')`,
  );
  await db.query(`INSERT INTO specialties (id, name) VALUES (1, 'General')`);
  await db.query(
    `INSERT INTO vet_specialties (vet_id, specialty_id) VALUES
      (1, 1), (2, 1), (3, 1), (4, 1), (5, 1), (6, 1)`,
  );
}
