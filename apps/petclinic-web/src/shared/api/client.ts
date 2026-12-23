/**
 * Shared, framework-neutral HTTP client for the Petclinic API.
 *
 * Owns only the transport contract: base URL, JSON parsing, and error mapping
 * to the documented API error codes. It never renders or interprets domain
 * behavior; callers own that.
 */

/** Base path for all API routes under the backend server. */
export const API_BASE_PATH = "/api/v1";

/**
 * A typed error for any response the API rejects with a non-2xx status. The
 * {@link code} is a stable API value; callers map it to a localized message.
 */
export class ApiError extends Error {
  readonly code: string;
  readonly status: number;

  constructor(status: number, code: string) {
    super(`API request failed with status ${status} (${code}).`);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

/**
 * The documented API error envelope shape: `{ error: { code, fields? } }`.
 * Only `error.code` is required by the contract; `fields` is optional.
 */
interface ApiErrorBody {
  error: {
    code: string;
    fields?: Record<string, string>;
  };
}

/**
 * Fetch a JSON body from the API. Non-2xx responses are mapped to {@link ApiError}
 * using the documented `error.code`. The caller is responsible for parsing the
 * success shape against its own types.
 */
export async function fetchApi<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const url = new URL(`${API_BASE_PATH}${path}`, window.location.origin);
  const response = await fetch(url, {
    credentials: "same-origin",
    headers: { Accept: "application/json", ...init.headers },
    ...init,
  });

  if (response.ok) {
    return (await response.json()) as T;
  }

  return handleNonOk(response);
}

/**
 * Read the documented error code from a non-2xx response body. Falls back to
 * `INTERNAL_ERROR` when the body is missing or malformed so the UI never leaks
 * a raw status code.
 */
async function handleNonOk(response: Response): Promise<never> {
  let code = "INTERNAL_ERROR";
  try {
    const body = (await response.json()) as ApiErrorBody;
    if (body?.error?.code) {
      code = body.error.code;
    }
  } catch {
    // Body was not JSON or empty; keep the documented internal fallback.
  }
  throw new ApiError(response.status, code);
}
