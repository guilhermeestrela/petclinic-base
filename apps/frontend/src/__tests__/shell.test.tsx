import { render, screen } from '@testing-library/react';
import App from '../app/App';

describe('App Shell', () => {
  test('renders without crashing', () => {
    render(<App />);
    const welcomeElement = screen.getByText(/Welcome to the Petclinic React Shell/i);
    expect(welcomeElement).toBeInTheDocument();
  });
});