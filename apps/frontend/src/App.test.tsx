import { MemoryRouter } from 'react-router-dom';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { App } from './app';

describe('App', () => {
  it('renders the stable empty shell and primary navigation', () => {
    const markup = renderToStaticMarkup(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );

    expect(markup).toContain('<header');
    expect(markup).toContain('aria-label="Primary navigation"');
    expect(markup).toContain('<main');
    expect(markup).toContain('<footer');
    expect(markup).not.toMatch(/placeholder|about page|home page/i);
  });
});
