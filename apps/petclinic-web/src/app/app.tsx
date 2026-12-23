import type React from "react";
import { AppRouter } from "./app-router";
import { I18nProvider } from "../i18n/i18n-provider";

/**
 * Root composition for the frontend application.
 *
 * Owns global setup only: the localization provider and routing. No Petclinic
 * feature behavior lives here; route composition is delegated to the router.
 */
export function App(): React.JSX.Element {
  return (
    <I18nProvider>
      <AppRouter />
    </I18nProvider>
  );
}
