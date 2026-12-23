import type React from "react";
import { useI18n } from "../i18n/i18n-provider";
import { supportedLocales } from "../i18n/locales";

/**
 * Persist the user's explicit locale selection. Selections are stored in
 * localStorage; the provider resolves missing/invalid values to the default.
 */
export function LocaleSelector(): React.JSX.Element {
  const { locale, setLocale } = useI18n();

  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="sr-only">Language</span>
      <select
        value={locale}
        onChange={(event) => setLocale(event.target.value as typeof locale)}
        className="rounded border border-gray-300 bg-white px-2 py-1 text-gray-900"
      >
        {supportedLocales.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
