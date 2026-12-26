import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { normalizeInitialLocation } from './lib/initial-route.js';
import './index.css';

// Redirecting/unknown URLs are normalised before hydration so React hydrates
// against the prerendered HTML that was actually served (no mismatch).
normalizeInitialLocation();

hydrateRoot(
  document.getElementById('root'),
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
