import { describe, it, expect } from 'vitest';
import { createApp } from './app';

describe('app', () => {
  it('creates an Express application', () => {
    const app = createApp();
    expect(app).toBeDefined();
    expect(typeof app.listen).toBe('function');
  });

  it('returns a new app instance on each call', () => {
    const app1 = createApp();
    const app2 = createApp();
    expect(app1).not.toBe(app2);
  });
});
