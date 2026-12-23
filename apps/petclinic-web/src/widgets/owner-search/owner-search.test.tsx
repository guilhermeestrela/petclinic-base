import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { I18nProvider } from "../../i18n/i18n-provider";
import type { Locale } from "../../i18n/locales";
import {
  searchOwners,
  type Owner,
  type OwnerPage,
} from "../../entities/owner/owners";
import { OwnerSearch } from "./owner-search";

vi.mock("../../entities/owner/owners");
const navigateMock = vi.fn();
vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react-router-dom")>();
  return { ...actual, useNavigate: () => navigateMock };
});

const search = vi.mocked(searchOwners);
const navigate = vi.mocked(navigateMock);

const pageSize = 5;

const STORAGE_KEY = "petclinic:locale";

function page(items: string[], page: number, totalPages: number): OwnerPage {
  const data: Owner[] = items.map((name, index) => ({
    id: index + 1,
    firstName: name.split(" ")[0],
    lastName: name.split(" ").slice(1).join(" "),
    address: `${index + 1} Main St`,
    city: "Springfield",
    telephone: "555-0000",
  }));
  return { data, page, pageSize, totalElements: data.length, totalPages };
}

function renderSearch(locale: Locale): void {
  window.localStorage.setItem(STORAGE_KEY, locale);
  render(
    <I18nProvider>
      <OwnerSearch />
    </I18nProvider>,
  );
}

beforeEach(() => {
  search.mockReset();
  navigate.mockClear();
});

describe("OwnerSearch", () => {
  it("sends the typed prefix and one-based page to the search API", async () => {
    search.mockImplementation(async () => page(["Ada Adams"], 1, 1));

    renderSearch("en");

    const input = await screen.findByRole("textbox");
    fireEvent.change(input, { target: { value: "Ada" } });
    fireEvent.click(await screen.findByRole("button", { name: "Search" }));

    await waitFor(() => expect(search).toHaveBeenLastCalledWith("Ada", 1));
  });

  it("navigates directly to the profile for a single match", async () => {
    search.mockImplementation(async () => page(["Ada Adams"], 1, 1));

    renderSearch("en");

    const input = await screen.findByRole("textbox");
    fireEvent.change(input, { target: { value: "Ada" } });
    fireEvent.click(await screen.findByRole("button", { name: "Search" }));

    await waitFor(() => expect(navigate).toHaveBeenCalledWith("/owners/1"));
  });

  it("shows a selectable list for multiple matches and navigates on row action", async () => {
    search.mockImplementation(async () =>
      page(["Ada Adams", "Alice Brown", "Mallory Clark"], 1, 1),
    );

    renderSearch("en");

    const input = await screen.findByRole("textbox");
    fireEvent.change(input, { target: { value: "A" } });
    fireEvent.click(await screen.findByRole("button", { name: "Search" }));

    const rows = await screen.findAllByRole("listitem");
    expect(rows).toHaveLength(3);

    fireEvent.click(
      within(rows[1]).getByRole("button", { name: "View profile" }),
    );
    expect(navigate).toHaveBeenCalledWith("/owners/2");
  });

  it("shows a no-results state when the search returns nothing", async () => {
    search.mockImplementation(async () => ({
      data: [],
      page: 1,
      pageSize,
      totalElements: 0,
      totalPages: 0,
    }));

    renderSearch("en");

    const input = await screen.findByRole("textbox");
    fireEvent.change(input, { target: { value: "Zzz" } });
    fireEvent.click(await screen.findByRole("button", { name: "Search" }));

    expect(
      await screen.findByText(/No owner found for "Zzz"./),
    ).toBeInTheDocument();
  });

  it("shows a generic error state when the request fails", async () => {
    search.mockRejectedValueOnce(new Error("boom"));

    renderSearch("en");

    const input = await screen.findByRole("textbox");
    fireEvent.change(input, { target: { value: "Ada" } });
    fireEvent.click(await screen.findByRole("button", { name: "Search" }));

    expect(await screen.findByText(/could not load the owners/i)).toBeInTheDocument();
  });

  it("paginates within a multi-match result set", async () => {
    search.mockImplementation(async (prefix, requested) =>
      page(
        [`Page ${requested} item 1`, `Page ${requested} item 2`],
        requested,
        3,
      ),
    );

    renderSearch("en");

    const input = await screen.findByRole("textbox");
    fireEvent.change(input, { target: { value: "A" } });
    fireEvent.click(await screen.findByRole("button", { name: "Search" }));

    const next = await screen.findByRole("button", { name: "Next" });
    fireEvent.click(next);
    expect(await screen.findByText(/Page 2 item 1/i)).toBeInTheDocument();
    expect(search).toHaveBeenLastCalledWith("A", 2);

    fireEvent.click(await screen.findByRole("button", { name: "Next" }));
    expect(await screen.findByText(/Page 3 item 1/i)).toBeInTheDocument();
    expect(await screen.findByRole("button", { name: "Next" })).toBeDisabled();
  });

  it("hides the raw prefix from the no-results message when empty", async () => {
    search.mockImplementation(async () => ({
      data: [],
      page: 1,
      pageSize,
      totalElements: 0,
      totalPages: 0,
    }));

    renderSearch("pt-BR");

    fireEvent.click(await screen.findByRole("button", { name: "Pesquisar" }));

    expect(await screen.findByText("Nenhum proprietário encontrado para \"\".")).toBeInTheDocument();
  });
});
