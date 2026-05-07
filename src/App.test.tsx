import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('rend la page d’accueil', () => {
  render(<App />);
  expect(screen.getByText(/Découvrir les collections/i)).toBeInTheDocument();
});
