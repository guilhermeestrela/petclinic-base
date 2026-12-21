export interface OwnerSummary {
  id: number;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  telephone: string;
}

export interface PaginationMeta {
  page: number;
  pageSize: number;
  totalPages: number;
  totalItems: number;
}

export interface OwnerPage {
  data: OwnerSummary[];
  meta: PaginationMeta;
}
