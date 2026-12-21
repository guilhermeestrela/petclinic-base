import { Pool, type PoolClient } from 'pg';
import type { HealthStatus } from './liveness';
import { config } from '../config';

export type PoolFactory = () => Pool;

let pool: Pool | null = null;
let poolFactory: PoolFactory = () => createPool();

function createPool(): Pool {
  return new Pool({
    host: config.pgHost,
    port: config.pgPort,
    database: config.pgDatabase,
    user: config.pgUser,
    password: config.pgPassword,
    ssl: config.pgSsl ? {} : undefined,
    max: 1,
    idleTimeoutMillis: 30_000,
  });
}

function getPool(): Pool {
  if (!pool) {
    pool = poolFactory();
  }
  return pool;
}

export function setPoolFactory(factory: PoolFactory): void {
  poolFactory = factory;
  pool = null;
}

export function destroyPool(): void {
  pool = null;
  poolFactory = () => createPool();
}

export async function checkReadiness(): Promise<HealthStatus> {
  const p = getPool();
  let client: PoolClient | null = null;
  try {
    client = await p.connect();
    await client.query('SELECT 1');
    return {
      status: 'UP',
      checks: {
        database: {
          status: 'UP',
          details: { host: config.pgHost, database: config.pgDatabase },
        },
      },
    };
  } catch (err) {
    return {
      status: 'DOWN',
      checks: {
        database: {
          status: 'DOWN',
          details: { error: (err as Error).message || String(err) },
        },
      },
    };
  } finally {
    if (client) {
      client.release();
    }
  }
}
