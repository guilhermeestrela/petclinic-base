import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { Pool } from 'pg';
import { createPool, checkHealth } from './connection';

const testUrl =
  process.env.TEST_DATABASE_URL ??
  'postgresql://petclinic:petclinic@localhost:5432/petclinic_test';

describe('db/connection', () => {
  let pool: Pool;

  beforeAll(async () => {
    pool = createPool(testUrl);
  });

  afterAll(async () => {
    await pool.end();
  });

  it('connects to the database and runs a query', async () => {
    const client = await pool.connect();
    try {
      const result = await client.query('SELECT 1 AS one');
      expect(result.rows[0].one).toBe(1);
    } finally {
      client.release();
    }
  });

  it('reports healthy status', async () => {
    await expect(checkHealth(testUrl)).resolves.toBeUndefined();
  });
});
