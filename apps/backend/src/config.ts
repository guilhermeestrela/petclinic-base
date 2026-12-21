export interface AppConfig {
  port: number;
  nodeEnv: 'development' | 'test' | 'production';
  pgHost: string;
  pgPort: number;
  pgDatabase: string;
  pgUser: string;
  pgPassword: string;
  pgSsl: boolean;
  logLevel: 'fatal' | 'error' | 'warn' | 'info' | 'debug' | 'trace';
}

function parseBoolean(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined) return fallback;
  const lower = value.toLowerCase();
  if (lower === 'true' || lower === '1') return true;
  if (lower === 'false' || lower === '0') return false;
  throw new Error(`Invalid boolean value: "${value}"`);
}

export function load(): AppConfig {
  const port = parsePort(process.env.PORT, 3000);
  const nodeEnv = parseEnv(process.env.NODE_ENV);
  const pgHost = process.env.PGHOST ?? 'localhost';
  const pgPort = parsePort(process.env.PGPORT, 5432);
  const pgDatabase = process.env.PGDATABASE ?? 'petclinic';
  const pgUser = process.env.PGUSER ?? 'petclinic';
  const pgPassword = process.env.PGPASSWORD ?? '';
  const pgSsl = parseBoolean(process.env.PG_SSL, false);
  const logLevel = parseLogLevel(process.env.LOG_LEVEL);

  return {
    port,
    nodeEnv,
    pgHost,
    pgPort,
    pgDatabase,
    pgUser,
    pgPassword,
    pgSsl,
    logLevel,
  };
}

function parsePort(value: string | undefined, fallback: number): number {
  if (value === undefined) return fallback;
  const n = Number(value);
  if (!Number.isInteger(n) || n < 1024 || n > 65535) {
    throw new Error(`Invalid port: "${value}"`);
  }
  return n;
}

function parseEnv(value: string | undefined): AppConfig['nodeEnv'] {
  if (value === undefined) return 'development';
  if (['development', 'test', 'production'].includes(value)) return value as AppConfig['nodeEnv'];
  throw new Error(`Invalid NODE_ENV: "${value}"`);
}

function parseLogLevel(
  value: string | undefined,
): AppConfig['logLevel'] {
  if (value === undefined) return 'info';
  if (
    ['fatal', 'error', 'warn', 'info', 'debug', 'trace'].includes(value)
  )
    return value as AppConfig['logLevel'];
  throw new Error(`Invalid LOG_LEVEL: "${value}"`);
}

export const config = load();
