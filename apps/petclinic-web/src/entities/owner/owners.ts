import { fetchApi } from "../../shared/api/index.js";
import type { OwnerPage } from "./owner.js";

/**
 * Read-only query for the owner search. The page index is one-based and
 * out-of-range values resolve to page 1 on the server; this client sends only
 * the validated page the UI controls.
 *
 * The last-name prefix is optional and trimmed; a missing or empty prefix
 * matches every owner. The caller owns the prefix semantics; this query sends
 * exactly what it is given.
 */
export function searchOwners(
  lastNamePrefix: string | undefined,
  page: number,
): Promise<OwnerPage> {
  const normalized = page < 1 ? 1 : page;
  const prefix = (lastNamePrefix ?? "").trim();
  const search = new URLSearchParams();
  if (prefix.length > 0) {
    search.set("lastNamePrefix", prefix);
  }
  search.set("page", String(normalized));
  return fetchApi<OwnerPage>(`/owners?${search.toString()}`);
}
