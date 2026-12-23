import type React from "react";
import { useI18n } from "../i18n/i18n-provider";
import { OwnerSearch } from "../widgets/owner-search/index.js";

/**
 * Owner search page. Owns only the section heading; the search widget owns the
 * search field, result states, paging, and navigation.
 */
export function Owners(): React.JSX.Element {
  const { t } = useI18n();

  return (
    <section>
      <h1 className="text-2xl font-bold text-gray-900">{t("search.title")}</h1>
      <div className="mt-4">
        <OwnerSearch />
      </div>
    </section>
  );
}
