import type React from "react";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { defaultLocale, resolveLocale, type Locale } from "./locales";
import { getMessage, mapApiErrorCode, type MessageKey } from "./messages";

const STORAGE_KEY = "petclinic:locale";

export interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: MessageKey) => string;
  translateApiError: (code: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

/**
 * Load the persisted locale preference. Missing or invalid values resolve to the
 * default locale (pt-BR) and are not written until the user makes a selection.
 */
export function readPersistedLocale(): Locale {
  try {
    const stored =
      typeof window !== "undefined" ? window.localStorage.getItem(STORAGE_KEY) : null;
    return resolveLocale(stored);
  } catch {
    return defaultLocale;
  }
}

export function I18nProvider({ children }: { children: ReactNode }): React.JSX.Element {
  const [locale, setLocaleState] = useState<Locale>(readPersistedLocale);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState((current) => {
      if (current === next) {
        return current;
      }
      try {
        if (typeof window !== "undefined") {
          window.localStorage.setItem(STORAGE_KEY, next);
        }
      } catch {
        // Persisted storage is best-effort; a failure must not break rendering.
      }
      return next;
    });
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      setLocale,
      t: (key) => getMessage(locale, key),
      translateApiError: (code) => mapApiErrorCode(locale, code),
    }),
    [locale, setLocale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within an I18nProvider.");
  }
  return context;
}
