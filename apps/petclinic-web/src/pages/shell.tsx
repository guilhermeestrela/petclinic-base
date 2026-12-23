import type React from "react";
import { NavLink } from "react-router-dom";
import { useI18n } from "../i18n/i18n-provider";
import { LocaleSelector } from "./locale-selector";

/**
 * Root shell page.
 *
 * Renders the stable navigation chrome for the empty shell. Navigation links
 * are inert placeholders (no feature routes yet); the locale selector persists
 * the user's language choice.
 */
export function Shell(): React.JSX.Element {
  const { t } = useI18n();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-brand-600/20 bg-brand text-white">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-4 py-3">
          <span className="text-lg font-semibold">{t("app.title")}</span>
          <LocaleSelector />
        </div>
      </header>

      <nav className="border-b border-gray-200 bg-gray-50">
        <div className="mx-auto flex w-full max-w-3xl gap-6 px-4">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `border-b-2 px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "border-brand text-brand"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/veterinarians"
            className={({ isActive }) =>
              `border-b-2 px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "border-brand text-brand"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`
            }
          >
            Veterinarians
          </NavLink>
        </div>
      </nav>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-900">{t("app.tagline")}</h1>
        <p className="mt-2 text-sm text-gray-500">
          Shell ready — feature pages are not implemented yet.
        </p>
      </main>
    </div>
  );
}
