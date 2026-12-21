export interface HealthStatus {
  status: 'UP' | 'DOWN';
  checks: Record<string, CheckStatus>;
}

export interface CheckStatus {
  status: 'UP' | 'DOWN';
  details?: Record<string, unknown>;
}

export function checkLiveness(): HealthStatus {
  return {
    status: 'UP',
    checks: {
      application: {
        status: 'UP',
        details: { timestamp: new Date().toISOString() },
      },
    },
  };
}
