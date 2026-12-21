import { describe, it, expect } from 'vitest';
import { checkLiveness } from './liveness';

describe('liveness', () => {
  it('returns UP status', () => {
    const status = checkLiveness();
    expect(status.status).toBe('UP');
  });

  it('includes application check', () => {
    const status = checkLiveness();
    expect(status.checks.application).toBeDefined();
    expect(status.checks.application.status).toBe('UP');
  });

  it('includes timestamp in details', () => {
    const status = checkLiveness();
    const timestamp = status.checks.application.details?.timestamp;
    expect(timestamp).toBeDefined();
    expect(new Date(timestamp as string).getTime()).toBeGreaterThan(0);
  });

  it('returns a fresh timestamp on each call', async () => {
    const s1 = checkLiveness();
    await new Promise((r) => setTimeout(r, 10));
    const s2 = checkLiveness();
    expect(s1.checks.application.details?.timestamp).not.toBe(
      s2.checks.application.details?.timestamp,
    );
  });
});
