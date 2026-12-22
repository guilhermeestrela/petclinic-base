/**
 * Stable error contract shared with the frontend, per the OpenAPI contract.
 *
 * Backend responses never include exception, SQL, configuration, or stack
 * details. The frontend maps these stable codes to localized messages.
 */

/** Stable, untranslated API error codes. */
export type ApiErrorCode =
  | "VALIDATION_FAILED"
  | "NOT_FOUND"
  | "PET_NAME_ALREADY_EXISTS"
  | "INTERNAL_ERROR";

/** Stable, untranslated field validation codes. */
export type ApiFieldCode =
  | "REQUIRED"
  | "TOO_LONG"
  | "INVALID_FORMAT"
  | "INVALID_DATE"
  | "UNKNOWN_VALUE"
  | "DUPLICATE";

/**
 * The shared error response body shape defined in the OpenAPI contract.
 * `error.code` is always present; `fields` is optional and only present for
 * validation errors.
 */
export interface ErrorResponse {
  error: {
    code: ApiErrorCode;
    fields?: Record<string, ApiFieldCode>;
  };
}

/**
 * Build an {@link ErrorResponse} body from a stable code and optional fields.
 */
export function buildErrorResponse(
  code: ApiErrorCode,
  fields?: Record<string, ApiFieldCode>,
): ErrorResponse {
  return fields
    ? { error: { code, fields } }
    : { error: { code } };
}
