import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import request from 'supertest';
import { createApp } from '../../app';
import { createMockPool } from './mockPool.js';
import type { Pool } from 'pg';

let mock: ReturnType<typeof createMockPool>;
let pool: Pool;
let app: ReturnType<typeof createApp>;

beforeEach(() => {
  mock = createMockPool();

  pool = {
    connect: () => mock.connect(),
    end: () => mock.end(),
  } as unknown as Pool;

  app = createApp({ pool });
});

afterEach(() => {
  mock.restore();
});

describe('PUT /owners/:ownerId', () => {
  it('updates an existing owner and returns the updated record', async () => {
    mock.mockQuery('SELECT', [
      { id: 1, first_name: 'George', last_name: 'Franklin', address: '110 W. Liberty St.', city: 'Madison', telephone: '6085551023' },
    ]);
    mock.mockQuery('UPDATE', [
      { id: 1, first_name: 'James', last_name: 'Franklin', address: '200 New Address', city: 'New City', telephone: '5555551234' },
    ]);

    const res = await request(app)
      .put('/api/v1/owners/1')
      .send({
        firstName: 'James',
        lastName: 'Franklin',
        address: '200 New Address',
        city: 'New City',
        telephone: '5555551234',
      });

    expect(res.status).toBe(200);
    expect(res.body.id).toBe(1);
    expect(res.body.firstName).toBe('James');
    expect(res.body.lastName).toBe('Franklin');
    expect(res.body.address).toBe('200 New Address');
    expect(res.body.city).toBe('New City');
    expect(res.body.telephone).toBe('5555551234');
  });

  it('returns 404 when the owner does not exist', async () => {
    mock.mockQuery('SELECT', []);

    const res = await request(app)
      .put('/api/v1/owners/999')
      .send({
        firstName: 'Nobody',
        lastName: 'Unknown',
        address: 'Nowhere',
        city: 'Void',
        telephone: '0000000000',
      });

    expect(res.status).toBe(404);
    expect(res.body.code).toBe('NOT_FOUND');
  });

  it('returns 400 for invalid telephone (non-numeric)', async () => {
    const res = await request(app)
      .put('/api/v1/owners/1')
      .send({
        firstName: 'George',
        lastName: 'Franklin',
        address: '110 W. Liberty St.',
        city: 'Madison',
        telephone: 'abc1234567',
      });

    expect(res.status).toBe(400);
    expect(res.body.code).toBe('VALIDATION_FAILED');
  });

  it('returns 400 for missing required fields', async () => {
    const res = await request(app)
      .put('/api/v1/owners/1')
      .send({
        firstName: 'George',
        // missing lastName, address, city, telephone
      });

    expect(res.status).toBe(400);
    expect(res.body.code).toBe('VALIDATION_FAILED');
  });

  it('returns 400 for telephone exceeding 10 digits', async () => {
    const res = await request(app)
      .put('/api/v1/owners/1')
      .send({
        firstName: 'George',
        lastName: 'Franklin',
        address: '110 W. Liberty St.',
        city: 'Madison',
        telephone: '12345678901',
      });

    expect(res.status).toBe(400);
    expect(res.body.code).toBe('VALIDATION_FAILED');
  });

  it('ignores identity fields (id, first_name, last_name) in the request body', async () => {
    mock.mockQuery('SELECT', [
      { id: 1, first_name: 'George', last_name: 'Franklin', address: '110 W. Liberty St.', city: 'Madison', telephone: '6085551023' },
    ]);
    mock.mockQuery('UPDATE', [
      { id: 1, first_name: 'George', last_name: 'Franklin', address: '200 New Address', city: 'New City', telephone: '5555551234' },
    ]);

    const res = await request(app)
      .put('/api/v1/owners/1')
      .send({
        id: 999,
        first_name: 'Hacker',
        last_name: 'Attempt',
        firstName: 'George',
        lastName: 'Franklin',
        address: '200 New Address',
        city: 'New City',
        telephone: '5555551234',
      });

    expect(res.status).toBe(200);
    expect(res.body.id).toBe(1);
    expect(res.body.firstName).toBe('George');
    expect(res.body.lastName).toBe('Franklin');
  });

  it('ignores first_name and last_name fields in the request body', async () => {
    mock.mockQuery('SELECT', [
      { id: 1, first_name: 'George', last_name: 'Franklin', address: '110 W. Liberty St.', city: 'Madison', telephone: '6085551023' },
    ]);
    mock.mockQuery('UPDATE', [
      { id: 1, first_name: 'George', last_name: 'Franklin', address: '200 New Address', city: 'New City', telephone: '5555551234' },
    ]);

    const res = await request(app)
      .put('/api/v1/owners/1')
      .send({
        first_name: 'Hacker',
        last_name: 'Attempt',
        firstName: 'George',
        lastName: 'Franklin',
        address: '200 New Address',
        city: 'New City',
        telephone: '5555551234',
      });

    expect(res.status).toBe(200);
    expect(res.body.firstName).toBe('George');
    expect(res.body.lastName).toBe('Franklin');
  });
});
