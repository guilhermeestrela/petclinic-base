/**
 * Health status contract shared with the frontend, per the OpenAPI contract.
 */

/** Overall process health. */
export type HealthStatusValue = "UP" | "DOWN";

/** Status of a single health check. */
export interface CheckStatus {
  status: HealthStatusValue;
  details?: Record<string, unknown>;
}

/**
 * The shared health response body shape defined in the OpenAPI contract.
 */
export interface HealthStatus {
  status: HealthStatusValue;
  checks: Record<string, CheckStatus>;
}

/**
 * Build a {@link HealthStatus} from a map of check results.
 * The overall status is DOWN when any check is DOWN.
 */
export function buildHealthStatus(checks: Record<string, CheckStatus>): HealthStatus {
  const status: HealthStatusValue = Object.values(checks).every(
    (check) => check.status === "UP",
  )
    ? "UP"
    : "DOWN";

  return { status, checks };
}
