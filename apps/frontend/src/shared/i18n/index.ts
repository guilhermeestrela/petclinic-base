import en from './locales/en.json' with { type: 'json' };
import ptBR from './locales/pt-BR.json' with { type: 'json' };

export type SupportedLocale = 'en' | 'pt-BR';

export const SUPPORTED_LOCALES: SupportedLocale[] = ['en', 'pt-BR'];

const FALLBACK_LOCALE: SupportedLocale = 'en';

const dictionaries: Record<SupportedLocale, Record<string, unknown>> = {
  en,
  'pt-BR': ptBR,
};

function resolveDictionary(locale: SupportedLocale): Record<string, unknown> {
  return dictionaries[locale] ?? dictionaries[FALLBACK_LOCALE];
}

export function detectLocale(acceptLanguageHeader?: string): SupportedLocale {
  if (acceptLanguageHeader) {
    const parsed = parseAcceptLanguage(acceptLanguageHeader);
    for (const locale of parsed) {
      if (SUPPORTED_LOCALES.includes(locale as SupportedLocale)) {
        return locale as SupportedLocale;
      }
    }
  }

  if (typeof navigator !== 'undefined') {
    const browserLocale = navigator.language;
    for (const locale of SUPPORTED_LOCALES) {
      if (browserLocale.toLowerCase().startsWith(locale.toLowerCase())) {
        return locale;
      }
    }
  }

  return FALLBACK_LOCALE;
}

interface ParsedLocale {
  tag: string;
  quality: number;
}

function parseAcceptLanguage(header: string): string[] {
  return header
    .split(',')
    .map((part) => {
      const [tag, ...params] = part.split(';');
      const qParam = params.find((p) => p.trim().startsWith('q='));
      const quality = qParam ? parseFloat(qParam.split('=')[1]) : 1;
      return { tag: tag.trim(), quality } as ParsedLocale;
    })
    .sort((a, b) => b.quality - a.quality)
    .map((parsed) => parsed.tag);
}

let currentLocale: SupportedLocale = FALLBACK_LOCALE;

export function setLocale(locale: SupportedLocale): void {
  currentLocale = locale;
}

export function getLocale(): SupportedLocale {
  return currentLocale;
}

export function t(key: string, params?: Record<string, string>): string {
  const dictionary = resolveDictionary(currentLocale);
  const value = getNestedValue(dictionary, key);
  if (typeof value !== 'string') {
    const fallbackDictionary = resolveDictionary(FALLBACK_LOCALE);
    const fallbackValue = getNestedValue(fallbackDictionary, key);
    if (typeof fallbackValue === 'string') {
      return interpolate(fallbackValue, params ?? {});
    }
    return key;
  }
  return interpolate(value, params ?? {});
}

function getNestedValue(obj: Record<string, unknown>, key: string): unknown {
  const parts = key.split('.');
  let current: unknown = obj;
  for (const part of parts) {
    if (current && typeof current === 'object' && part in (current as Record<string, unknown>)) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return undefined;
    }
  }
  return current;
}

function interpolate(value: string, params: Record<string, string>): string {
  return value.replace(/\{(\w+)\}/g, (_match, key) => params[key] ?? `{${key}}`);
}

export function translateError(code: string): string {
  return t(`errors.${code}`);
}
