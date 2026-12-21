import { describe, it, expect, beforeEach } from 'vitest';
import { checkReadiness, destroyPool, setPoolFactory } from './readiness';

describe('readiness', () => {
  beforeEach(() => {
    destroyPool();
  });

  it('returns UP when database query succeeds', async () => {
    const mockClient = {
      query: async () => ({ rows: [{ '?column?': 1 }] }),
      release: () => {},
    };

    setPoolFactory(() => ({
      connect: async () => mockClient,
      end: () => {},
    } as any));

    const status = await checkReadiness();
    expect(status.status).toBe('UP');
    expect(status.checks.database.status).toBe('UP');
  });

  it('returns DOWN when database is unreachable', async () => {
    setPoolFactory(() => ({
      connect: async () => {
        throw new Error('ECONNREFUSED');
      },
      end: () => {},
    } as any));

    const status = await checkReadiness();

    expect(status.status).toBe('DOWN');
    expect(status.checks.database.status).toBe('DOWN');
    expect(status.checks.database.details?.error).toContain('ECONNREFUSED');
  });
});
