import type { VeterinarianPage, VeterinarianListQuery } from '@entities/veterinarian/types';

const API_BASE = '/api/v1';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...init?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

export async function fetchVeterinarians(query: VeterinarianListQuery = {}): Promise<VeterinarianPage> {
  const params = new URLSearchParams();
  if (query.page !== undefined) {
    params.set('page', String(query.page));
  }
  const queryString = params.toString();
  const path = queryString ? `/veterinarians?${queryString}` : '/veterinarians';
  return request<VeterinarianPage>(path);
}
