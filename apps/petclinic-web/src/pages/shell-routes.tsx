import type React from "react";
import { Route, Routes } from "react-router-dom";
import { Shell } from "./shell";

/**
 * Root route composition. Registers only the shell route for now; feature page
 * routes are composed by later paired plans.
 */
export function ShellRoutes(): React.JSX.Element {
  return (
    <Routes>
      <Route path="/" element={<Shell />} />
    </Routes>
  );
}
