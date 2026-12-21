import { describe, it, expect, beforeAll, afterAll, afterEach } from 'vitest';
import request from 'supertest';
import { Pool } from 'pg';
import { createApp } from '../../app';
import { createPool as createTestPool } from '../../db/connection';
import { config } from '../../config';

let pool: Pool;

beforeAll(() => {
  pool = createTestPool(config.testDatabaseUrl);
});

afterAll(async () => {
  await pool.end();
});

afterEach(async () => {
  await pool.query('DELETE FROM vets');
});

describe('GET /api/v1/veterinarians', () => {
  it('returns 200 with paginated veterinarian data', async () => {
    await pool.query(
      `INSERT INTO vets (id, first_name, last_name) VALUES (1, 'James', 'Carter')`,
    );

    const res = await request(createApp({ pool })).get('/api/v1/veterinarians');

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({
      page: 1,
      pageSize: 5,
      totalElements: 1,
      totalPages: 1,
    });
    expect(res.body.data).toHaveLength(1);
    expect(res.body.data[0]).toMatchObject({
      id: 1,
      firstName: 'James',
      lastName: 'Carter',
      specialties: [],
    });
  });

  it('returns empty data array for empty catalog', async () => {
    const res = await request(createApp({ pool })).get('/api/v1/veterinarians');

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({
      page: 1,
      pageSize: 5,
      totalElements: 0,
      totalPages: 0,
    });
    expect(res.body.data).toEqual([]);
  });

  it('applies pagination with pageSize', async () => {
    for (let i = 1; i <= 7; i++) {
      await pool.query(
        `INSERT INTO vets (id, first_name, last_name) VALUES ($1, 'Name', 'Last$i')`,
        [i],
      );
    }

    const res = await request(createApp({ pool })).get(
      '/api/v1/veterinarians?pageSize=3',
    );

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(3);
    expect(res.body.totalElements).toBe(7);
    expect(res.body.totalPages).toBe(3);
  });

  it('resolves invalid page to page 1', async () => {
    await pool.query(
      `INSERT INTO vets (id, first_name, last_name) VALUES (1, 'James', 'Carter')`,
    );

    const res = await request(createApp({ pool })).get(
      '/api/v1/veterinarians?page=-1',
    );

    expect(res.status).toBe(200);
    expect(res.body.page).toBe(1);
  });

  it('resolves out-of-range page to page 1', async () => {
    await pool.query(
      `INSERT INTO vets (id, first_name, last_name) VALUES (1, 'James', 'Carter')`,
    );

    const res = await request(createApp({ pool })).get(
      '/api/v1/veterinarians?page=999',
    );

    expect(res.status).toBe(200);
    expect(res.body.page).toBe(1);
    expect(res.body.data).toHaveLength(1);
  });

  it('orders veterinarians case-insensitively by last name', async () => {
    await pool.query(
      `INSERT INTO vets (id, first_name, last_name) VALUES
        (1, 'A', 'Smith'),
        (2, 'B', 'adams'),
        (3, 'C', 'Brown'),
        (4, 'D', 'adam')`,
    );

    const res = await request(createApp({ pool })).get(
      '/api/v1/veterinarians?pageSize=100',
    );

    expect(res.status).toBe(200);
    const lastNames = res.body.data.map((v: { lastName: string }) => v.lastName);
    expect(lastNames).toEqual(['adam', 'adams', 'Brown', 'Smith']);
  });

  it('returns 500 on database failure without leaking details', async () => {
    const badPool = createTestPool('postgresql://invalid:invalid@invalid:5432/invalid');
    const res = await request(createApp({ pool: badPool })).get(
      '/api/v1/veterinarians',
    );

    expect(res.status).toBe(500);
    expect(res.body).toMatchObject({
      code: 'INTERNAL_ERROR',
      message: 'An internal error occurred',
    });
    expect(res.body.message).not.toContain('password');
    expect(res.body.message).not.toContain('invalid');
    await badPool.end();
  });
});
