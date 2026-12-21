import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import { createApp } from '../app';

describe('health endpoints', () => {
  const app = createApp();

  it('GET /api/v1/healthz returns 200 with UP status', async () => {
    const res = await request(app).get('/api/v1/healthz');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('UP');
    expect(res.body.checks.application.status).toBe('UP');
  });

  it('GET /api/v1/readyz returns 200 or 503 depending on DB', async () => {
    const res = await request(app).get('/api/v1/readyz');
    expect([200, 503]).toContain(res.status);
    expect(res.body.status).toBeDefined();
    expect(['UP', 'DOWN']).toContain(res.body.status);
    expect(res.body.checks.database).toBeDefined();
  });

  it('GET /api/v1/unknown returns 404', async () => {
    const res = await request(app).get('/api/v1/unknown');
    expect(res.status).toBe(404);
    expect(res.body.code).toBe('NOT_FOUND');
  });
});
