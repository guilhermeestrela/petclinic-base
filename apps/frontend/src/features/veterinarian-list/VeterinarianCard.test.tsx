import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { VeterinarianCard } from './VeterinarianCard';
import type { Veterinarian } from '@entities/veterinarian/types';

const mockVeterinarian: Veterinarian = {
  id: 1,
  firstName: 'James',
  lastName: 'Carter',
  specialties: ['general', 'surgery'],
};

const mockVeterinarianNoSpecialties: Veterinarian = {
  id: 2,
  firstName: 'Rafael',
  lastName: 'Ortega',
  specialties: [],
};

describe('VeterinarianCard', () => {
  it('renders veterinarian name', () => {
    render(<VeterinarianCard veterinarian={mockVeterinarian} />);

    expect(screen.getByText('James Carter')).toBeInTheDocument();
  });

  it('renders specialties', () => {
    render(<VeterinarianCard veterinarian={mockVeterinarian} />);

    expect(screen.getByText('general')).toBeInTheDocument();
    expect(screen.getByText('surgery')).toBeInTheDocument();
  });

  it('renders "No specialties listed" when no specialties', () => {
    render(<VeterinarianCard veterinarian={mockVeterinarianNoSpecialties} />);

    expect(screen.getByText('No specialties listed')).toBeInTheDocument();
  });

  it('does not render specialties section when no specialties', () => {
    const { container } = render(
      <VeterinarianCard veterinarian={mockVeterinarianNoSpecialties} />
    );

    const specialtySection = container.querySelector('[data-testid="specialties"]');
    expect(specialtySection).not.toBeInTheDocument();
  });
});
