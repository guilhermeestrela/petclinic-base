import type { PoolClient, QueryResult } from 'pg';

export interface MockPool {
  client: PoolClient;
  restore: () => void;
  mockQuery: (command: string, rows: unknown[]) => void;
}

export function createMockPool(): MockPool {
  const queries: Array<{ command: string; rows: unknown[] }> = [];
  let queryIndex = 0;

  const mockClient = {
    query: async (command: string, _values?: unknown[]) => {
      const mockQuery = queries[queryIndex++];
      if (!mockQuery) {
        throw new Error(`No more mocked queries configured`);
      }
      if (command.toLowerCase().startsWith(mockQuery.command.toLowerCase())) {
        return { rows: mockQuery.rows } as QueryResult;
      }
      throw new Error(`Unexpected query: ${command}`);
    },
    release: () => {},
  } as unknown as PoolClient;

  return {
    client: mockClient,
    restore: () => {},
    mockQuery: (command: string, rows: unknown[]) => {
      queries.push({ command, rows });
    },
  };
}
