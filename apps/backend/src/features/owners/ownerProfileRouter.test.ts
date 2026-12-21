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
  await pool.query('DELETE FROM visits');
  await pool.query('DELETE FROM pets');
  await pool.query('DELETE FROM owners');
});

describe('GET /api/v1/owners/:ownerId', () => {
  it('returns 200 with full owner profile including pets and visits', async () => {
    await pool.query(
      `INSERT INTO owners (id, first_name, last_name, address, city, telephone)
       VALUES (100, 'George', 'Franklin', '110 W. Liberty St.', 'Madison', '6085551023')
       ON CONFLICT DO NOTHING`,
    );
    await pool.query(
      `INSERT INTO pets (id, name, birth_date, type_id, owner_id)
       VALUES (100, 'Leo', '2000-09-07', 1, 100)
       ON CONFLICT DO NOTHING`,
    );
    await pool.query(
      `INSERT INTO visits (id, pet_id, visit_date, description)
       VALUES (100, 100, '2010-03-04', 'rabies shot')
       ON CONFLICT DO NOTHING`,
    );

    const res = await request(createApp({ pool })).get('/api/v1/owners/100');

    if (res.status !== 200) {
      console.error('DEBUG STATUS:', res.status);
      console.error('DEBUG BODY:', JSON.stringify(res.body, null, 2));
      console.error('DEBUG HEADERS:', JSON.stringify(res.headers, null, 2));
    }
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({
      id: 100,
      firstName: 'George',
      lastName: 'Franklin',
      address: '110 W. Liberty St.',
      city: 'Madison',
      telephone: '6085551023',
      pets: [
        {
          id: 100,
          name: 'Leo',
          birthDate: '2000-09-07',
          type: 'cat',
          visits: [
            {
              id: 100,
              visitDate: '2010-03-04',
              description: 'rabies shot',
            },
          ],
        },
      ],
    });
  });

  it('returns 200 with owner but no pets or visits', async () => {
    await pool.query(
      `INSERT INTO owners (id, first_name, last_name, address, city, telephone)
       VALUES (101, 'Peter', 'McTavish', '2387 S. 5th St.', 'McMurray', '6085557349')
       ON CONFLICT DO NOTHING`,
    );

    const res = await request(createApp({ pool })).get('/api/v1/owners/101');

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({
      id: 101,
      firstName: 'Peter',
      lastName: 'McTavish',
      address: '2387 S. 5th St.',
      city: 'McMurray',
      telephone: '6085557349',
      pets: [],
    });
  });

  it('returns 404 when owner does not exist', async () => {
    const res = await request(createApp({ pool })).get('/api/v1/owners/9999');

    expect(res.status).toBe(404);
    expect(res.body).toMatchObject({
      code: 'NOT_FOUND',
    });
  });

  it('does not return pets from another owner', async () => {
    await pool.query(
      `INSERT INTO owners (id, first_name, last_name, address, city, telephone)
       VALUES (102, 'George', 'Franklin', '110 W. Liberty St.', 'Madison', '6085551023')
       ON CONFLICT DO NOTHING`,
    );
    await pool.query(
      `INSERT INTO owners (id, first_name, last_name, address, city, telephone)
       VALUES (103, 'Betty', 'Davis', '638 Cardinal Ave.', 'Sun Prairie', '6085551749')
       ON CONFLICT DO NOTHING`,
    );
    await pool.query(
      `INSERT INTO pets (id, name, birth_date, type_id, owner_id)
       VALUES (102, 'Basil', '2002-08-06', 6, 103)
       ON CONFLICT DO NOTHING`,
    );

    const res = await request(createApp({ pool })).get('/api/v1/owners/102');

    expect(res.status).toBe(200);
    expect(res.body.pets).toEqual([]);
  });
});
