import type { PoolClient, QueryResult } from 'pg';

export interface MockPool {
  client: PoolClient;
  connect: () => Promise<PoolClient>;
  end: () => Promise<void>;
  restore: () => void;
  mockQuery: (command: string, rows: unknown[]) => void;
}

export function createMockPool(): MockPool {
  const queries: Array<{ command: string; rows: unknown[] }> = [];
  let queryIndex = 0;

  const createMockClient = (): PoolClient => {
    const client = {
      query: async (command: string, _values?: unknown[]) => {
        const mockQuery = queries[queryIndex++];
        if (!mockQuery) {
          throw new Error(`No more mocked queries configured`);
        }
        if (command.toLowerCase().startsWith(mockQuery.command.toLowerCase())) {
          return {
            rows: mockQuery.rows,
            rowCount: mockQuery.rows.length,
          } as QueryResult;
        }
        throw new Error(`Unexpected query: ${command}`);
      },
      release: () => {},
    } as unknown as PoolClient;
    return client;
  };

  return {
    client: createMockClient(),
    connect: () => Promise.resolve(createMockClient()),
    end: () => Promise.resolve(),
    restore: () => {
      queries.length = 0;
      queryIndex = 0;
    },
    mockQuery: (command: string, rows: unknown[]) => {
      queries.push({ command, rows });
    },
  } as unknown as MockPool;
}
