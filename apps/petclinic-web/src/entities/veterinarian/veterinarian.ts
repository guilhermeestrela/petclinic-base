/**
 * Domain concepts for the veterinarian directory. These types mirror the
 * published `Veterinarian` and `VeterinarianPage` API schemas, not the legacy
 * JAXB envelope.
 */

/** A single veterinarian as returned by the API. */
export interface Veterinarian {
  readonly id: number;
  readonly firstName: string;
  readonly lastName: string;
  readonly specialties: readonly string[];
}

/** A page of veterinarians as returned by the API. */
export interface VeterinarianPage {
  readonly data: readonly Veterinarian[];
  readonly page: number;
  readonly pageSize: number;
  readonly totalElements: number;
  readonly totalPages: number;
}

/** The fixed page size agreed in the API contract. */
export const VETERINARIAN_PAGE_SIZE = 5;
