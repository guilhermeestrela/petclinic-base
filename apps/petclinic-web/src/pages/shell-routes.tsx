import type React from "react";
import { Route, Routes } from "react-router-dom";
import { Shell } from "./shell";
import { Veterinarians } from "./veterinarians";

/**
 * Root route composition. Registers the shell route and the veterinarian
 * directory page; more feature pages are composed by later paired plans.
 */
export function ShellRoutes(): React.JSX.Element {
  return (
    <Routes>
      <Route path="/" element={<Shell />} />
      <Route path="/veterinarians" element={<Veterinarians />} />
    </Routes>
  );
}
