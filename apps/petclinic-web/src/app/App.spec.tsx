import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { App } from './App';

describe('App shell', () => {
  it('renders the primary navigation and an empty page region', () => {
    render(<App />);

    expect(screen.getByRole('navigation', { name: 'Primary navigation' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Petclinic' }).getAttribute('href')).toBe('/');
    expect(screen.getByRole('main', { name: 'Page content' }).childElementCount).toBe(0);
  });
});
