import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { isPageId } from '../utils/routes';
import '../styles/fonts.css';
import '../styles/tokens.css';
import '../styles/global.css';
import '../styles/layout.css';
import '../styles/responsive.css';
import '../styles/motion.css';
import '../styles/accents.css';
import '../styles/home-pricing.css';

const root = document.getElementById('root');
if (root) {
  const page = isPageId(root.dataset.page) ? root.dataset.page : 'inicio';
  createRoot(root).render(<React.StrictMode><App page={page} search={window.location.search}/></React.StrictMode>);
}
