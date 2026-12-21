import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Pagination } from './Pagination';

function renderWithProviders(ui: React.ReactElement) {
  return render(ui, {
    wrapper: ({ children }) => <MemoryRouter>{children}</MemoryRouter>,
  });
}

describe('Pagination', () => {
  it('renders previous and next buttons', () => {
    renderWithProviders(<Pagination currentPage={1} totalPages={3} />);

    expect(screen.getByText('Previous')).toBeInTheDocument();
    expect(screen.getByText('Next')).toBeInTheDocument();
  });

  it('disables previous button on first page', () => {
    renderWithProviders(<Pagination currentPage={1} totalPages={3} />);

    const prevButton = screen.getByText('Previous').closest('button');
    expect(prevButton).toBeDisabled();
  });

  it('disables next button on last page', () => {
    renderWithProviders(<Pagination currentPage={3} totalPages={3} />);

    const nextButton = screen.getByText('Next').closest('button');
    expect(nextButton).toBeDisabled();
  });

  it('enables both buttons when not on first or last page', () => {
    renderWithProviders(<Pagination currentPage={2} totalPages={3} />);

    const prevButton = screen.getByText('Previous').closest('button');
    const nextButton = screen.getByText('Next').closest('button');

    expect(prevButton).not.toBeDisabled();
    expect(nextButton).not.toBeDisabled();
  });

  it('calls onPageChange when next button is clicked', () => {
    const mockOnPageChange = vi.fn();
    renderWithProviders(<Pagination currentPage={1} totalPages={3} onPageChange={mockOnPageChange} />);

    fireEvent.click(screen.getByText('Next'));
    expect(mockOnPageChange).toHaveBeenCalledWith(2);
  });

  it('calls onPageChange when previous button is clicked', () => {
    const mockOnPageChange = vi.fn();
    renderWithProviders(<Pagination currentPage={2} totalPages={3} onPageChange={mockOnPageChange} />);

    fireEvent.click(screen.getByText('Previous'));
    expect(mockOnPageChange).toHaveBeenCalledWith(1);
  });

  it('does not call onPageChange when button is disabled', () => {
    const mockOnPageChange = vi.fn();
    renderWithProviders(<Pagination currentPage={1} totalPages={3} onPageChange={mockOnPageChange} />);

    fireEvent.click(screen.getByText('Previous'));
    expect(mockOnPageChange).not.toHaveBeenCalled();
  });
});
