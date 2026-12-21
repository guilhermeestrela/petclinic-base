import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { load } from './config';

describe('config', () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    // Clear relevant env vars so defaults apply
    for (const key of Object.keys(process.env)) {
      if (
        key.startsWith('PG') ||
        key === 'PORT' ||
        key === 'NODE_ENV' ||
        key === 'LOG_LEVEL' ||
        key === 'TEST_DATABASE_URL'
      ) {
        delete process.env[key];
      }
    }
    // Set TEST_DATABASE_URL by default so most tests can run
    process.env.TEST_DATABASE_URL =
      'postgresql://test:test@localhost:5432/petclinic_test';
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it('loads defaults when no env vars are set', () => {
    process.env.TEST_DATABASE_URL =
      'postgresql://test:test@localhost:5432/petclinic_test';
    const cfg = load();
    expect(cfg.port).toBe(3000);
    expect(cfg.nodeEnv).toBe('development');
    expect(cfg.pgHost).toBe('localhost');
    expect(cfg.pgPort).toBe(5432);
    expect(cfg.pgDatabase).toBe('petclinic');
    expect(cfg.pgUser).toBe('petclinic');
    expect(cfg.pgPassword).toBe('');
    expect(cfg.pgSsl).toBe(false);
    expect(cfg.logLevel).toBe('info');
    expect(cfg.databaseUrl).toBe(
      'postgresql://petclinic:@localhost:5432/petclinic',
    );
    expect(cfg.testDatabaseUrl).toBe(
      'postgresql://test:test@localhost:5432/petclinic_test',
    );
  });

  it('throws when TEST_DATABASE_URL is missing', () => {
    delete process.env.TEST_DATABASE_URL;
    expect(() => load()).toThrow();
  });

  it('parses PORT from environment', () => {
    process.env.PORT = '8080';
    const cfg = load();
    expect(cfg.port).toBe(8080);
  });

  it('rejects invalid PORT', () => {
    process.env.PORT = '99999';
    expect(() => load()).toThrow('Invalid port');
  });

  it('parses NODE_ENV from environment', () => {
    process.env.NODE_ENV = 'test';
    const cfg = load();
    expect(cfg.nodeEnv).toBe('test');
  });

  it('rejects invalid NODE_ENV', () => {
    process.env.NODE_ENV = 'staging';
    expect(() => load()).toThrow('Invalid NODE_ENV');
  });

  it('parses PGSSL from environment', () => {
    process.env.PG_SSL = 'true';
    const cfg = load();
    expect(cfg.pgSsl).toBe(true);
  });

  it('rejects invalid boolean value', () => {
    process.env.PG_SSL = 'maybe';
    expect(() => load()).toThrow('Invalid boolean value');
  });

  it('parses LOG_LEVEL from environment', () => {
    process.env.LOG_LEVEL = 'debug';
    const cfg = load();
    expect(cfg.logLevel).toBe('debug');
  });

  it('rejects invalid LOG_LEVEL', () => {
    process.env.LOG_LEVEL = 'verbose';
    expect(() => load()).toThrow('Invalid LOG_LEVEL');
  });
});
