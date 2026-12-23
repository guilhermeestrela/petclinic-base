import type React from "react";
import { BrowserRouter } from "react-router-dom";
import { ShellRoutes } from "../pages/shell-routes";

/**
 * Root shell layout.
 *
 * Provides the app-wide `<BrowserRouter>` and renders the root shell page,
 * which owns the stable navigation chrome. No feature routes are registered
 * yet; they are composed when paired plans establish page contracts.
 */
export function AppRouter(): React.JSX.Element {
  return (
    <BrowserRouter>
      <ShellRoutes />
    </BrowserRouter>
  );
}
