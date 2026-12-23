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
    "directory.title": "Veterinários",
    "directory.page.info": "Página {page} de {totalPages}",
    "directory.page.previous": "Anterior",
    "directory.page.next": "Próximo",
    "directory.loading": "Carregando...",
    "directory.empty": "Nada por aqui ainda.",
    "directory.error": "Não foi possível carregar os veterinários. Tente novamente mais tarde.",
    "directory.specialties.empty": "Sem especialidades",
  },
  en: {
    "app.title": "Petclinic",
    "app.tagline": "Veterinary clinic management system",
    "error.internal": "An unexpected error occurred. Please try again later.",
    "error.validation": "Invalid input. Please check the highlighted fields.",
    "error.notFound": "The requested resource was not found.",
    "directory.title": "Veterinarians",
    "directory.page.info": "Page {page} of {totalPages}",
    "directory.page.previous": "Previous",
    "directory.page.next": "Next",
    "directory.loading": "Loading...",
    "directory.empty": "Nothing here yet.",
    "directory.error": "We could not load the veterinarians. Please try again later.",
    "directory.specialties.empty": "No specialties",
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
 * Look up a message and interpolate `{ name }` placeholders. Interpolation is
 * applied only to the resolved value so callers never inject into an unknown
 * key. Missing keys fall back to the default locale and then the key itself.
 */
export function formatMessage(
  locale: Locale,
  key: MessageKey,
  params: Record<string, string | number>,
): string {
  const value = getMessage(locale, key);
  return value.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in params ? String(params[name]) : match,
  );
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
