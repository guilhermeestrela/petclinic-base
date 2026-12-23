import type React from "react";
import { useCallback, useEffect, useState } from "react";
import { useI18n } from "../../i18n/i18n-provider";
import { formatMessage } from "../../i18n/messages.js";
import { listVeterinarians } from "../../entities/veterinarian/veterinarians.js";
import type { Veterinarian, VeterinarianPage } from "../../entities/veterinarian/veterinarian.js";

/**
 * Screen section that lists veterinarians with five-item paging.
 *
 * Owns only the page-navigation behavior: it reads the backend's approved
 * alphabetical order from the API, renders name and specialties, and exposes
 * previous/next controls. It performs no veterinarian mutation.
 */
export function VeterinarianDirectory(): React.JSX.Element {
  const { t } = useI18n();
  const [page, setPage] = useState(1);
  const [state, setState] = useState<
    | { kind: "loading" }
    | { kind: "data"; pageData: VeterinarianPage }
    | { kind: "empty" }
    | { kind: "error" }
  >({ kind: "loading" });

  const load = useCallback((nextPage: number) => {
    setState({ kind: "loading" });
    listVeterinarians(nextPage)
      .then((pageData) => {
        if (pageData.data.length === 0) {
          setState({ kind: "empty" });
          return;
        }
        setState({ kind: "data", pageData });
      })
      .catch(() => {
        setState({ kind: "error" });
      });
  }, []);

  useEffect(() => {
    load(page);
    // Only (re)load when the user changes the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const goToPrevious = useCallback(() => setPage((current) => Math.max(1, current - 1)), []);
  const goToNext = useCallback(() => setPage((current) => current + 1), []);

  if (state.kind === "loading") {
    return <p className="text-sm text-gray-500">{t("directory.loading")}</p>;
  }

  if (state.kind === "error") {
    return <p className="text-sm text-red-600">{t("directory.error")}</p>;
  }

  if (state.kind === "empty") {
    return <p className="text-sm text-gray-500">{t("directory.empty")}</p>;
  }

  return (
    <div>
      <VeterinarianList veterinarians={state.pageData.data} />
      <VeterinarianPaging
        current={state.pageData.page}
        totalPages={state.pageData.totalPages}
        onPrevious={goToPrevious}
        onNext={goToNext}
      />
    </div>
  );
}

/** Render a single veterinarian row: name and their specialties. */
function VeterinarianRow({ veterinarian }: { veterinarian: Veterinarian }): React.JSX.Element {
  const { t } = useI18n();

  const display = veterinarian.specialties.filter((name) => name.length > 0);

  return (
    <li className="border-b border-gray-200 py-3">
      <span className="text-sm font-medium text-gray-900">
        {veterinarian.firstName} {veterinarian.lastName}
      </span>
      <span className="block text-sm text-gray-500">
        {display.length > 0 ? display.join(", ") : t("directory.specialties.empty")}
      </span>
    </li>
  );
}

function VeterinarianList({ veterinarians }: { veterinarians: readonly Veterinarian[] }): React.JSX.Element {
  return (
    <ul className="list-none">
      {veterinarians.map((vet) => (
        <VeterinarianRow key={vet.id} veterinarian={vet} />
      ))}
    </ul>
  );
}

interface PagingProps {
  current: number;
  totalPages: number;
  onPrevious: () => void;
  onNext: () => void;
}

/**
 * Previous/next paging controls. Disabled at the boundaries so the UI never
 * requests an out-of-range page; out-of-range values resolve to page 1 on the
 * server.
 */
function VeterinarianPaging({ current, totalPages, onPrevious, onNext }: PagingProps): React.JSX.Element {
  const { t, locale } = useI18n();

  return (
    <div className="mt-4 flex items-center justify-between">
      <button
        type="button"
        onClick={onPrevious}
        disabled={current <= 1}
        className="rounded border border-gray-300 bg-white px-3 py-1 text-sm text-gray-900 disabled:opacity-40"
      >
        {t("directory.page.previous")}
      </button>
      <span className="text-sm text-gray-600">
        {formatMessage(
          locale,
          "directory.page.info",
          { page: String(current), totalPages: String(totalPages) },
        )}
      </span>
      <button
        type="button"
        onClick={onNext}
        disabled={current >= totalPages}
        className="rounded border border-gray-300 bg-white px-3 py-1 text-sm text-gray-900 disabled:opacity-40"
      >
        {t("directory.page.next")}
      </button>
    </div>
  );
}


