import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";
import { Shell } from "./shell";
import { I18nProvider } from "../i18n/i18n-provider";

function renderShell(): void {
  render(
    <I18nProvider>
      <MemoryRouter initialEntries={["/"]}>
        <Shell />
      </MemoryRouter>
    </I18nProvider>,
  );
}

describe("React shell", () => {
  it("renders the app title and tagline", () => {
    renderShell();
    expect(screen.getByText("Petclinic")).toBeInTheDocument();
    expect(
      screen.getByText("Sistema de gerenciamento de clínicas veterinárias"),
    ).toBeInTheDocument();
  });

  it("renders the root navigation link in the active state", () => {
    renderShell();
    const home = screen.getByRole("link", { name: "Home" });
    expect(home).toHaveAttribute("aria-current", "page");
  });

  it("defaults to pt-BR and exposes an English option", () => {
    renderShell();
    const selector = screen.getByRole("combobox", { name: "Language" }) as HTMLSelectElement;
    expect(selector.value).toBe("pt-BR");
    expect(
      [...selector.options].some((option) => option.value === "en"),
    ).toBe(true);
  });

  it("persists a locale selection to localStorage", () => {
    renderShell();
    const selector = screen.getByRole("combobox", { name: "Language" }) as HTMLSelectElement;
    selector.value = "en";
    selector.dispatchEvent(new window.Event("change", { bubbles: true }));
    expect(window.localStorage.getItem("petclinic:locale")).toBe("en");
  });
});
