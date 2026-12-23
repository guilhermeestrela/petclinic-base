/**
 * Domain concepts for the owner search. These types mirror the published
 * `Owner` and `OwnerPage` API schemas, not the legacy JAXB envelope.
 */

/** A single owner as returned by the API. */
export interface Owner {
  readonly id: number;
  readonly firstName: string;
  readonly lastName: string;
  readonly address: string;
  readonly city: string;
  readonly telephone: string;
}

/** A page of owners as returned by the API. */
export interface OwnerPage {
  readonly data: readonly Owner[];
  readonly page: number;
  readonly pageSize: number;
  readonly totalElements: number;
  readonly totalPages: number;
}

/** The fixed page size agreed in the API contract. */
export const OWNER_PAGE_SIZE = 5;
