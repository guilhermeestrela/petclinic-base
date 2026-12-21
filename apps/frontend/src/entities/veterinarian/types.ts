export interface Veterinarian {
  id: number;
  firstName: string;
  lastName: string;
  specialties: string[];
}

export interface VeterinarianPage {
  data: Veterinarian[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

export interface VeterinarianListQuery {
  page?: number;
}
