
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

describe('App Rendering', () => {
  it('should render the main application component', () => {
    // Render the App component with a MemoryRouter because it uses <Link>
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );

    // Check if the "Categery" heading from App.jsx is present
    const headingElement = screen.getByText(/Categery/i);
    expect(headingElement).toBeInTheDocument();
  });
});
