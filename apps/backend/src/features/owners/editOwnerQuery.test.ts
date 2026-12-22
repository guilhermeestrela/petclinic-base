import { describe, it, expect } from 'vitest';
import { EditOwnerQuery } from './editOwnerQuery.js';
import { createMockPool } from './mockPool.js';

describe('EditOwnerQuery', () => {
  it('returns the updated owner when the owner exists', async () => {
    const mock = createMockPool();
    mock.mockQuery('SELECT', [
      { id: 1, first_name: 'George', last_name: 'Franklin', address: '110 W. Liberty St.', city: 'Madison', telephone: '6085551023' },
    ]);
    mock.mockQuery('UPDATE', [
      { id: 1, first_name: 'James', last_name: 'Franklin', address: '200 New Address', city: 'New City', telephone: '5555551234' },
    ]);

    const query = new EditOwnerQuery(mock as unknown as import('pg').Pool);
    const result = await query.execute(1, {
      firstName: 'James',
      lastName: 'Franklin',
      address: '200 New Address',
      city: 'New City',
      telephone: '5555551234',
    });

    expect(result).not.toBeNull();
    expect(result!.id).toBe(1);
    expect(result!.first_name).toBe('James');
    expect(result!.last_name).toBe('Franklin');
    expect(result!.address).toBe('200 New Address');
    expect(result!.city).toBe('New City');
    expect(result!.telephone).toBe('5555551234');
  });

  it('returns null when owner does not exist', async () => {
    const mock = createMockPool();
    mock.mockQuery('SELECT', []);

    const query = new EditOwnerQuery(mock as unknown as import('pg').Pool);
    const result = await query.execute(9999, {
      firstName: 'James',
      lastName: 'Franklin',
      address: '200 New Address',
      city: 'New City',
      telephone: '5555551234',
    });

    expect(result).toBeNull();
  });

  it('does not update when owner is not found', async () => {
    const mock = createMockPool();
    mock.mockQuery('SELECT', []);

    const query = new EditOwnerQuery(mock as unknown as import('pg').Pool);
    await query.execute(9999, {
      firstName: 'James',
      lastName: 'Franklin',
      address: '200 New Address',
      city: 'New City',
      telephone: '5555551234',
    });

    // The mock should have only one query (SELECT) — no UPDATE was called.
    // We verify by checking the mock doesn't throw on restore (meaning no unexpected second query).
    expect(() => mock.restore()).not.toThrow();
  });
});
