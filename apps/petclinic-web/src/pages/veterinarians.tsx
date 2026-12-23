import type React from "react";
import { useI18n } from "../i18n/i18n-provider";
import { VeterinarianDirectory } from "../widgets/veterinarian-directory/index.js";

/**
 * Veterinarian directory page. Owns only the section heading; the directory
 * widget owns the listing, paging, and state behavior.
 */
export function Veterinarians(): React.JSX.Element {
  const { t } = useI18n();

  return (
    <section>
      <h1 className="text-2xl font-bold text-gray-900">{t("directory.title")}</h1>
      <div className="mt-4">
        <VeterinarianDirectory />
      </div>
    </section>
  );
}
