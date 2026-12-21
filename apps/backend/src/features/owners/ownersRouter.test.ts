import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { normalizeLastNamePrefix, validatePage } from './ownersValidation.js';
import { searchByLastNamePrefix } from './ownersQuery.js';

describe('ownersValidation', () => {
  describe('normalizeLastNamePrefix', () => {
    it('returns empty string for undefined', () => {
      expect(normalizeLastNamePrefix(undefined)).toBe('');
    });

    it('returns empty string for null', () => {
      expect(normalizeLastNamePrefix(null)).toBe('');
    });

    it('returns empty string for empty string', () => {
      expect(normalizeLastNamePrefix('')).toBe('');
    });

    it('trims whitespace', () => {
      expect(normalizeLastNamePrefix('  Smith  ')).toBe('Smith');
    });

    it('returns string as-is when no whitespace', () => {
      expect(normalizeLastNamePrefix('Smith')).toBe('Smith');
    });

    it('throws for non-string', () => {
      expect(() => normalizeLastNamePrefix(123)).toThrow('lastNamePrefix must be a string');
    });
  });

  describe('validatePage', () => {
    it('returns 1 for undefined', () => {
      expect(validatePage(undefined)).toBe(1);
    });

    it('returns 1 for null', () => {
      expect(validatePage(null)).toBe(1);
    });

    it('returns 1 for empty string', () => {
      expect(validatePage('')).toBe(1);
    });

    it('returns 1 for negative number', () => {
      expect(validatePage('-1')).toBe(1);
    });

    it('returns 1 for zero', () => {
      expect(validatePage('0')).toBe(1);
    });

    it('returns 1 for out-of-range', () => {
      expect(validatePage('10001')).toBe(1);
    });

    it('returns valid page number', () => {
      expect(validatePage('5')).toBe(5);
    });

    it('throws for non-string', () => {
      expect(() => validatePage(123)).toThrow('page must be a string');
    });

    it('throws for non-integer', () => {
      expect(() => validatePage('1.5')).toThrow('page must be an integer');
    });
  });
});

describe('ownersQuery', () => {
  // Mock pool for unit testing
  const mockPool = {
    query: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns empty page when no owners match', async () => {
    mockPool.query
      .mockResolvedValueOnce({ rows: [{ total: '0' }] })
      .mockResolvedValueOnce({ rows: [] });

    const result = await searchByLastNamePrefix(mockPool as any, 'NonExistent', 1);

    expect(result.data).toEqual([]);
    expect(result.meta).toEqual({
      page: 1,
      pageSize: 5,
      totalPages: 1,
      totalItems: 0,
    });
  });

  it('returns correct pagination metadata', async () => {
    const rows = Array.from({ length: 7 }, (_, i) => ({
      id: i + 1,
      first_name: `First${i}`,
      last_name: 'Smith',
      address: `Address${i}`,
      city: 'City',
      telephone: '123',
    }));

    mockPool.query
      .mockResolvedValueOnce({ rows: [{ total: '7' }] })
      .mockResolvedValueOnce({ rows: rows.slice(0, 5) });

    const result = await searchByLastNamePrefix(mockPool as any, 'Smith', 1);

    expect(result.data).toHaveLength(5);
    expect(result.meta).toEqual({
      page: 1,
      pageSize: 5,
      totalPages: 2,
      totalItems: 7,
    });
  });

  it('uses correct SQL query', async () => {
    mockPool.query
      .mockResolvedValueOnce({ rows: [{ total: '1' }] })
      .mockResolvedValueOnce({ rows: [] });

    await searchByLastNamePrefix(mockPool as any, 'Smith', 2);

    expect(mockPool.query).toHaveBeenCalledTimes(2);
    const [countQuery, dataQuery] = mockPool.query.mock.calls;

    expect(countQuery[0]).toContain('COUNT(*)');
    expect(countQuery[0]).toContain('ILIKE');
    expect(countQuery[1]).toEqual(['Smith%']);

    expect(dataQuery[0]).toContain('ORDER BY last_name');
    expect(dataQuery[1]).toEqual(['Smith%', 5, 5]);
  });
});
