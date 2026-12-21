import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { VeterinarianList } from './VeterinarianList';
import type { Veterinarian } from '@entities/veterinarian/types';

const mockVeterinarians: Veterinarian[] = [
  { id: 1, firstName: 'James', lastName: 'Carter', specialties: ['general'] },
  { id: 2, firstName: 'Helen', lastName: 'Leary', specialties: ['radiology'] },
  { id: 3, firstName: 'Linda', lastName: 'Douglas', specialties: ['surgery'] },
  { id: 4, firstName: 'Rafael', lastName: 'Ortega', specialties: [] },
  { id: 5, firstName: 'Henry', lastName: 'Stevens', specialties: ['dermatology'] },
  { id: 6, firstName: 'Shirley', lastName: 'Jones', specialties: ['cardiology'] },
];

const mockFetch = vi.fn();

vi.mock('@shared/api/veterinarians', () => ({
  fetchVeterinarians: (page: number) => mockFetch(page),
}));

function renderWithProviders(ui: React.ReactElement) {
  return render(ui, {
    wrapper: ({ children }) => <MemoryRouter>{children}</MemoryRouter>,
  });
}

describe('VeterinarianList', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders loading state initially', () => {
    mockFetch.mockReturnValue(new Promise(() => {})); // Never resolves

    renderWithProviders(<VeterinarianList />);

    expect(screen.getByText('Loading veterinarians...')).toBeInTheDocument();
  });

  it('renders empty state when no veterinarians', async () => {
    mockFetch.mockResolvedValue({
      data: [],
      page: 1,
      pageSize: 5,
      totalItems: 0,
      totalPages: 0,
    });

    renderWithProviders(<VeterinarianList />);

    await waitFor(() => {
      expect(screen.getByText('No veterinarians found.')).toBeInTheDocument();
    });
  });

  it('renders veterinarians in alphabetical order', async () => {
    mockFetch.mockResolvedValue({
      data: mockVeterinarians,
      page: 1,
      pageSize: 5,
      totalItems: 6,
      totalPages: 2,
    });

    renderWithProviders(<VeterinarianList />);

    await waitFor(() => {
      expect(screen.getByText('James Carter')).toBeInTheDocument();
      expect(screen.getByText('Helen Leary')).toBeInTheDocument();
      expect(screen.getByText('Linda Douglas')).toBeInTheDocument();
      expect(screen.getByText('Rafael Ortega')).toBeInTheDocument();
      expect(screen.getByText('Henry Stevens')).toBeInTheDocument();
    });

    // Verify order: Carter, Leary, Douglas, Ortega, Stevens
    const items = screen.getAllByRole('heading', { level: 3 });
    expect(items[0].textContent).toBe('James Carter');
    expect(items[1].textContent).toBe('Helen Leary');
    expect(items[2].textContent).toBe('Linda Douglas');
    expect(items[3].textContent).toBe('Rafael Ortega');
    expect(items[4].textContent).toBe('Henry Stevens');
  });

  it('renders specialties for each veterinarian', async () => {
    mockFetch.mockResolvedValue({
      data: mockVeterinarians,
      page: 1,
      pageSize: 5,
      totalItems: 6,
      totalPages: 2,
    });

    renderWithProviders(<VeterinarianList />);

    await waitFor(() => {
      expect(screen.getByText('general')).toBeInTheDocument();
      expect(screen.getByText('radiology')).toBeInTheDocument();
      expect(screen.getByText('surgery')).toBeInTheDocument();
      expect(screen.getByText('dermatology')).toBeInTheDocument();
      expect(screen.getByText('cardiology')).toBeInTheDocument();
    });
  });

  it('renders "No specialties listed" for veterinarians without specialties', async () => {
    mockFetch.mockResolvedValue({
      data: mockVeterinarians,
      page: 1,
      pageSize: 5,
      totalItems: 6,
      totalPages: 2,
    });

    renderWithProviders(<VeterinarianList />);

    await waitFor(() => {
      expect(screen.getByText('No specialties listed')).toBeInTheDocument();
    });
  });

  it('renders pagination controls', async () => {
    mockFetch.mockResolvedValue({
      data: mockVeterinarians.slice(0, 5),
      page: 1,
      pageSize: 5,
      totalItems: 6,
      totalPages: 2,
    });

    renderWithProviders(<VeterinarianList />);

    await waitFor(() => {
      expect(screen.getByText('Next')).toBeInTheDocument();
    });
  });

  it('handles API error gracefully', async () => {
    mockFetch.mockRejectedValue(new Error('Network error'));

    renderWithProviders(<VeterinarianList />);

    await waitFor(() => {
      expect(screen.getByText('An error occurred while loading veterinarians.')).toBeInTheDocument();
    });
  });
});
