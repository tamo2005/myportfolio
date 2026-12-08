/**
 * main.jsx
 * Entry point: loads the fonts and styles, then mounts the app.
 */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { SpeedInsights } from '@vercel/speed-insights/react';

// Fonts are bundled with the site, so there are no requests to Google Fonts.
import '@fontsource/anton/latin-400.css';
import '@fontsource/bangers/latin-400.css';
import '@fontsource-variable/archivo/wdth.css';
import 'lenis/dist/lenis.css';
import './styles/index.css';

import App from './App.jsx';
import { printConsoleGreeting } from './lib/consoleGreeting.js';

printConsoleGreeting();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {import.meta.env.PROD && <SpeedInsights />}
  </StrictMode>,
);
