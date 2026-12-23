import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, it, vi } from "vitest";
import fs from "node:fs";
import { MemoryRouter } from "react-router-dom";
import { I18nProvider } from "../../i18n/i18n-provider";
import type { Locale } from "../../i18n/locales";
import { searchOwners } from "../../entities/owner/owners";
import { OwnerSearch } from "./owner-search";

vi.mock("../../entities/owner/owners");
const search = vi.mocked(searchOwners);

const STORAGE_KEY = "petclinic:locale";

function renderSearch(locale: Locale): void {
  window.localStorage.setItem(STORAGE_KEY, locale);
  render(
    <I18nProvider>
      <MemoryRouter>
        <OwnerSearch />
      </MemoryRouter>
    </I18nProvider>,
  );
}

describe("locale probe", () => {
  it("en no-results", async () => {
    search.mockImplementation(async () => ({
      data: [],
      page: 1,
      pageSize: 5,
      totalElements: 0,
      totalPages: 0,
    }));
    renderSearch("en");
    const input = await screen.findByRole("textbox");
    fireEvent.change(input, { target: { value: "Zzz" } });
    fireEvent.click(await screen.findByRole("button", { name: "Search" }));
    await waitFor(() =>
      expect(document.body.innerHTML).not.toContain("Loading"),
    );
    fs.writeFileSync("/tmp/locale-probe.txt", document.body.innerHTML);
  });
});
