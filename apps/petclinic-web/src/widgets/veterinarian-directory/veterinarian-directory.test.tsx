import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { I18nProvider } from "../../i18n/i18n-provider";
import type { Locale } from "../../i18n/locales";
import {
  listVeterinarians,
  type Veterinarian,
  type VeterinarianPage,
} from "../../entities/veterinarian/veterinarians";
import { VeterinarianDirectory } from "./veterinarian-directory";

vi.mock("../../entities/veterinarian/veterinarians");

const list = vi.mocked(listVeterinarians);

const pageSize = 5;

const STORAGE_KEY = "petclinic:locale";

function page(items: string[], page: number, totalPages: number): VeterinarianPage {
  const data: Veterinarian[] = items.map((name, index) => ({
    id: index + 1,
    firstName: name.split(" ")[0],
    lastName: name.split(" ").slice(1).join(" "),
    specialties: ["General"],
  }));
  return { data, page, pageSize, totalElements: data.length, totalPages };
}

function renderWithLocale(locale: Locale): void {
  window.localStorage.setItem(STORAGE_KEY, locale);
  render(
    <I18nProvider>
      <VeterinarianDirectory />
    </I18nProvider>,
  );
}

beforeEach(() => {
  list.mockReset();
  list.mockImplementation(async (page) => page(page));
});

describe("VeterinarianDirectory", () => {
  it("shows the loading state before the first response resolves", async () => {
    let resolve: (value: VeterinarianPage) => void = () => undefined;
    list.mockImplementationOnce(() =>
      new Promise<VeterinarianPage>((res) => {
        resolve = res;
      }),
    );

    renderWithLocale("pt-BR");
    expect(await screen.findByText("Carregando...")).toBeInTheDocument();

    resolve(page(["Dra. Ana"], 1, 1));
    await waitFor(() => expect(list).toHaveBeenLastCalledWith(1));
  });

  it("renders names in the backend-approved alphabetical order", async () => {
    list.mockImplementation(async () =>
      page(["Ada Adams", "Alice Brown", "Mallory Clark"], 1, 1),
    );

    renderWithLocale("en");

    const rows = await screen.findAllByRole("listitem");
    // Each row renders the name "firstName lastName" split across text nodes;
    // match by the full normalized text to assert alphabetical order.
    const firstNames = rows.map((row) => {
      const text = within(row).getByText((content, element) =>
        ["Ada Adams", "Alice Brown", "Mallory Clark"].includes(element?.textContent?.trim() ?? ""),
      ).textContent;
      return text?.split(" ")[0] ?? "";
    });
    expect(firstNames).toEqual(["Ada", "Alice", "Mallory"]);
  });

  it("navigates to the next page and disables the control at the last page", async () => {
    list.mockImplementation(async (requested) =>
      page([`Page ${requested} item 1`], requested, 3),
    );

    renderWithLocale("en");

    const next = await screen.findByRole("button", { name: "Next" });

    fireEvent.click(next);
    expect(await screen.findByText(/Page 2 item 1/i)).toBeInTheDocument();
    expect(list).toHaveBeenLastCalledWith(2);

    fireEvent.click(await screen.findByRole("button", { name: "Next" }));
    expect(await screen.findByText(/Page 3 item 1/i)).toBeInTheDocument();
    expect(list).toHaveBeenLastCalledWith(3);
    expect(await screen.findByRole("button", { name: "Next" })).toBeDisabled();
  });

  it("disables the previous control on the first page", async () => {
    list.mockImplementation(async () => page(["First page"], 1, 1));

    renderWithLocale("en");

    const previous = await screen.findByRole("button", { name: "Previous" });
    expect(previous).toBeDisabled();
  });

  it("shows an empty state when the catalog has no veterinarians", async () => {
    list.mockImplementation(async () => ({
      data: [],
      page: 1,
      pageSize,
      totalElements: 0,
      totalPages: 0,
    }));

    renderWithLocale("pt-BR");

    expect(await screen.findByText("Nada por aqui ainda.")).toBeInTheDocument();
  });

  it("shows a generic error state when the request fails", async () => {
    list.mockRejectedValueOnce(new Error("boom"));

    renderWithLocale("en");

    expect(await screen.findByText(/could not load/i)).toBeInTheDocument();
  });
});
