import { defaultLocale, isSupportedLocale, type Locale } from "./locales";

export type MessageKey = string;

type Messages = Partial<Record<MessageKey, string>>;

const catalog: Record<Locale, Messages> = {
  "pt-BR": {
    "app.title": "Petclinic",
    "app.tagline": "Sistema de gerenciamento de clínicas veterinárias",
    "error.internal": "Ocorreu um erro inesperado. Tente novamente mais tarde.",
    "error.validation": "Dados inválidos. Verifique os campos destacados.",
    "error.notFound": "O recurso solicitado não foi encontrado.",
  },
  en: {
    "app.title": "Petclinic",
    "app.tagline": "Veterinary clinic management system",
    "error.internal": "An unexpected error occurred. Please try again later.",
    "error.validation": "Invalid input. Please check the highlighted fields.",
    "error.notFound": "The requested resource was not found.",
  },
};

/**
 * Look up a message for the resolved locale. Missing keys fall back to the
 * default locale, and missing fallbacks return the key so callers never render
 * an empty string.
 */
export function getMessage(locale: Locale, key: MessageKey): string {
  const value = catalog[locale]?.[key];
  if (value) {
    return value;
  }
  const fallback = catalog[defaultLocale]?.[key];
  return fallback ?? key;
}

/**
 * Map a stable API error code to a frontend message key. Unknown codes map to
 * the internal-error message so the UI never leaks raw API codes.
 */
export function mapApiErrorCode(locale: Locale, code: string): string {
  const messageKey =
    code === "VALIDATION_FAILED"
      ? "error.validation"
      : code === "NOT_FOUND"
        ? "error.notFound"
        : "error.internal";
  return getMessage(locale, messageKey);
}

/**
 * Build the `Accept-Language` header value for the current locale. The frontend
 * sends `pt-BR` or `en`; a single `en` tag is used for English.
 */
export function acceptLanguage(locale: Locale): string {
  return locale === "en" ? "en" : "pt-BR";
}

export function normalizeLocale(value: string | null | undefined): Locale {
  return isSupportedLocale(value) ? value : defaultLocale;
}
