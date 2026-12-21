import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { App } from './App';

function renderWithRouter(ui: React.ReactElement) {
  return render(<MemoryRouter>{ui}</MemoryRouter>);
}

describe('App', () => {
  it('renders the Petclinic heading', () => {
    renderWithRouter(<App />);
    expect(screen.getByText('Petclinic')).toBeInTheDocument();
  });

  it('renders the home page content', () => {
    renderWithRouter(<App />);
    expect(
      screen.getByText('Welcome to Petclinic')
    ).toBeInTheDocument();
  });
});
