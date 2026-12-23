import type React from "react";
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useI18n } from "../../i18n/i18n-provider";
import { formatMessage } from "../../i18n/messages.js";
import { searchOwners } from "../../entities/owner/owners.js";
import type { Owner, OwnerPage } from "../../entities/owner/owner.js";

/**
 * Screen section that lets a user search owners by last-name prefix and open
 * the matching profile.
 *
 * Owns only the search behavior: it sends the entered prefix to the backend's
 * approved search API, interprets the result count, and routes the user —
 * directly to the profile for a single match, or into a selectable, paged list
 * for several. It performs no owner mutation and renders no raw API errors.
 */
export function OwnerSearch(): React.JSX.Element {
  const { t, locale } = useI18n();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [searchKey, setSearchKey] = useState(0);
  const [state, setState] = useState<
    | { kind: "loading" }
    | { kind: "noResults"; prefix: string }
    | { kind: "oneMatch"; owner: Owner }
    | { kind: "data"; pageData: OwnerPage }
    | { kind: "error" }
  >({ kind: "loading" });

  const runSearch = useCallback(
    (nextPage: number) => {
      setState({ kind: "loading" });
      searchOwners(query, nextPage)
        .then((pageData) => {
          const matches = pageData.data.length;
          if (matches === 0) {
            setState({ kind: "noResults", prefix: query });
          } else if (matches === 1) {
            setState({ kind: "oneMatch", owner: pageData.data[0] });
          } else {
            setState({ kind: "data", pageData });
          }
        })
        .catch(() => {
          setState({ kind: "error" });
        });
    },
    [query],
  );

  // (Re)load once the user submits and whenever they change the page. The
  // `searchKey` forces a reload on submit even when the page never moved. The
  // widget shows only the field on mount and only queries after the first
  // submit, so a single-match API response never routes before the user acts.
  useEffect(() => {
    if (searchKey === 0) {
      return;
    }
    setSubmitted(true);
    runSearch(page);
    // Only (re)load on submit and page changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchKey, page]);

  // A single match opens the profile immediately; several matches stay selectable.
  useEffect(() => {
    if (state.kind === "oneMatch") {
      navigate(`/owners/${state.owner.id}`);
    }
  }, [state, navigate]);

  const onSubmit = useCallback(
    (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setPage(1);
      setSearchKey((current) => current + 1);
    },
    [],
  );

  const goToPrevious = useCallback(
    () => setPage((current) => Math.max(1, current - 1)),
    [],
  );
  const goToNext = useCallback(() => setPage((current) => current + 1), []);

  const openOwner = useCallback(
    (id: number) => navigate(`/owners/${id}`),
    [navigate],
  );

  if (!submitted) {
    return (
      <OwnerSearchForm
        label={t("search.label")}
        placeholder={t("search.placeholder")}
        submit={t("search.submit")}
        value={query}
        onChange={setQuery}
        onSubmit={onSubmit}
      />
    );
  }

  if (state.kind === "loading") {
    return (
      <div>
        <OwnerSearchForm
          label={t("search.label")}
          placeholder={t("search.placeholder")}
          submit={t("search.submit")}
          value={query}
          onChange={setQuery}
          onSubmit={onSubmit}
        />
        <p className="mt-4 text-sm text-gray-500">{t("search.loading")}</p>
      </div>
    );
  }

  if (state.kind === "error") {
    return (
      <div>
        <OwnerSearchForm
          label={t("search.label")}
          placeholder={t("search.placeholder")}
          submit={t("search.submit")}
          value={query}
          onChange={setQuery}
          onSubmit={onSubmit}
        />
        <p className="mt-4 text-sm text-red-600">{t("search.error")}</p>
      </div>
    );
  }

  if (state.kind === "noResults") {
    return (
      <div>
        <OwnerSearchForm
          label={t("search.label")}
          placeholder={t("search.placeholder")}
          submit={t("search.submit")}
          value={query}
          onChange={setQuery}
          onSubmit={onSubmit}
        />
        <p className="mt-4 text-sm text-gray-500">
          {formatMessage(locale, "search.noResults", { prefix: state.prefix })}
        </p>
      </div>
    );
  }

  if (state.kind === "oneMatch") {
    return (
      <div>
        <OwnerSearchForm
          label={t("search.label")}
          placeholder={t("search.placeholder")}
          submit={t("search.submit")}
          value={query}
          onChange={setQuery}
          onSubmit={onSubmit}
        />
        <p className="mt-4 text-sm text-gray-500">{t("search.oneMatch")}</p>
      </div>
    );
  }

  return (
    <div>
      <OwnerSearchForm
        label={t("search.label")}
        placeholder={t("search.placeholder")}
        submit={t("search.submit")}
        value={query}
        onChange={setQuery}
        onSubmit={onSubmit}
      />
      <OwnerList owners={state.pageData.data} onSelect={openOwner} />
      <OwnerPaging
        current={state.pageData.page}
        totalPages={state.pageData.totalPages}
        onPrevious={goToPrevious}
        onNext={goToNext}
      />
    </div>
  );
}

/** A labeled search field that submits the current last-name prefix. */
function OwnerSearchForm({
  label,
  placeholder,
  submit,
  value,
  onChange,
  onSubmit,
}: {
  label: string;
  placeholder: string;
  submit: string;
  value: string;
  onChange: (value: string) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}): React.JSX.Element {
  return (
    <form onSubmit={onSubmit} className="mt-4 flex gap-2">
      <label className="sr-only">{label}</label>
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded border border-gray-300 px-3 py-1 text-sm text-gray-900"
      />
      <button
        type="submit"
        className="rounded bg-brand-600 px-3 py-1 text-sm font-medium text-white"
      >
        {submit}
      </button>
    </form>
  );
}

/** Render a single selectable owner row. */
function OwnerRow({
  owner,
  onSelect,
}: {
  owner: Owner;
  onSelect: (id: number) => void;
}): React.JSX.Element {
  const { t } = useI18n();
  return (
    <li className="border-b border-gray-200 py-3">
      <span className="text-sm font-medium text-gray-900">
        {owner.firstName} {owner.lastName}
      </span>
      <span className="block text-sm text-gray-500">
        {`${owner.address}, ${owner.city}`}
      </span>
      <button
        type="button"
        onClick={() => onSelect(owner.id)}
        className="mt-1 text-sm font-medium text-brand-600 hover:text-brand-800"
      >
        {t("search.openProfile")}
      </button>
    </li>
  );
}

function OwnerList({
  owners,
  onSelect,
}: {
  owners: readonly Owner[];
  onSelect: (id: number) => void;
}): React.JSX.Element {
  return (
    <ul className="list-none">
      {owners.map((owner) => (
        <OwnerRow key={owner.id} owner={owner} onSelect={onSelect} />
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
 * server. The search field is not re-queried on page change.
 */
function OwnerPaging({ current, totalPages, onPrevious, onNext }: PagingProps): React.JSX.Element {
  const { t, locale } = useI18n();

  return (
    <div className="mt-4 flex items-center justify-between">
      <button
        type="button"
        onClick={onPrevious}
        disabled={current <= 1}
        className="rounded border border-gray-300 bg-white px-3 py-1 text-sm text-gray-900 disabled:opacity-40"
      >
        {t("search.page.previous")}
      </button>
      <span className="text-sm text-gray-600">
        {formatMessage(
          locale,
          "search.page.info",
          { page: String(current), totalPages: String(totalPages) },
        )}
      </span>
      <button
        type="button"
        onClick={onNext}
        disabled={current >= totalPages}
        className="rounded border border-gray-300 bg-white px-3 py-1 text-sm text-gray-900 disabled:opacity-40"
      >
        {t("search.page.next")}
      </button>
    </div>
  );
}
