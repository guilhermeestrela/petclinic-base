import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { createMockPool, type MockPool } from './mockPool.js';
import { OwnerProfileQuery } from './ownerProfileQuery.js';

describe('OwnerProfileQuery', () => {
  let mockPool: MockPool;

  beforeEach(() => {
    mockPool = createMockPool();
  });

  afterEach(() => {
    mockPool.restore();
  });

  describe('execute', () => {
    it('should return owner profile with pets and visits', async () => {
      mockPool.mockQuery('SELECT', [
        { id: 1, first_name: 'George', last_name: 'Franklin', city: 'Madison', telephone: '6085551023' },
      ]);
      mockPool.mockQuery('SELECT', [
        { id: 1, name: 'Leo', birth_date: '2008-09-07', type_id: 1, type_name: 'cat' },
      ]);
      mockPool.mockQuery('SELECT', [
        { id: 1, visit_date: '2025-01-01', description: 'annual checkup' },
      ]);
      mockPool.mockQuery('SELECT', []);

      const query = new OwnerProfileQuery(mockPool.client);
      const result = await query.execute(1);

      expect(result).toEqual({
        id: 1,
        firstName: 'George',
        lastName: 'Franklin',
        city: 'Madison',
        telephone: '6085551023',
        pets: [
          {
            id: 1,
            name: 'Leo',
            birthDate: '2008-09-07',
            typeId: 1,
            typeName: 'cat',
            visits: [
              { id: 1, visitDate: '2025-01-01', description: 'annual checkup' },
            ],
          },
        ],
      });
    });

    it('should return null for missing owner', async () => {
      mockPool.mockQuery('SELECT', []);

      const query = new OwnerProfileQuery(mockPool.client);
      const result = await query.execute(999);

      expect(result).toBeNull();
    });

    it('should return owner without pets when no pets exist', async () => {
      mockPool.mockQuery('SELECT', [
        { id: 1, first_name: 'Betty', last_name: 'Davis', city: 'McFarland', telephone: '6085558763' },
      ]);
      mockPool.mockQuery('SELECT', []);

      const query = new OwnerProfileQuery(mockPool.client);
      const result = await query.execute(1);

      expect(result).toEqual({
        id: 1,
        firstName: 'Betty',
        lastName: 'Davis',
        city: 'McFarland',
        telephone: '6085558763',
        pets: [],
      });
    });

    it('should not return pets from other owners', async () => {
      mockPool.mockQuery('SELECT', [
        { id: 1, first_name: 'George', last_name: 'Franklin', city: 'Madison', telephone: '6085551023' },
      ]);
      // Query returns no pets for owner 1 (pets belong to other owners)
      mockPool.mockQuery('SELECT', []);

      const query = new OwnerProfileQuery(mockPool.client);
      const result = await query.execute(1);

      expect(result?.pets).toHaveLength(0);
    });
  });
});
