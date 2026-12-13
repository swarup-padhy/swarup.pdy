import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/instrument-sans';
import '@fontsource-variable/red-hat-mono';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import './styles/index.css';

const rootEl = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Hydrate prerendered HTML in production; mount fresh in Vite dev server
const hasPrerenderedMarkup =
  rootEl.firstElementChild !== null;

if (hasPrerenderedMarkup) {
  hydrateRoot(rootEl, app);
} else {
  createRoot(rootEl).render(app);
}
