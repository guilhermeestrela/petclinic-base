export type Locale = "pt-BR" | "en";

export const supportedLocales: readonly Locale[] = ["pt-BR", "en"];

export const defaultLocale: Locale = "pt-BR";

export function isSupportedLocale(value: string | null | undefined): value is Locale {
  return typeof value === "string" && (supportedLocales as readonly string[]).includes(value);
}

/**
 * Resolve the locale to use.
 *
 * Missing or invalid preferences resolve to the default locale (pt-BR), per the
 * shared implementation decisions. `Accept-Language` negotiation is handled by
 * the backend; the frontend persists and reads the user's explicit selection.
 */
export function resolveLocale(preference: string | null | undefined): Locale {
  return isSupportedLocale(preference) ? preference : defaultLocale;
}
