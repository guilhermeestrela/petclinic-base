import { fetchApi } from "../../shared/api/index.js";
import type { VeterinarianPage } from "./veterinarian.js";

/**
 * Read-only query for the veterinarian directory. The page index is one-based
 * and out-of-range values resolve to page 1 on the server; this client sends
 * only the validated page the UI controls.
 */
export function listVeterinarians(page: number): Promise<VeterinarianPage> {
  const normalized = page < 1 ? 1 : page;
  return fetchApi<VeterinarianPage>(`/veterinarians?page=${normalized}`);
}
