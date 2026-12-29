import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { isPageId } from './lib/routes';
import './styles/fonts.css';
import './styles/global.css';
import './styles/responsive.css';

const root = document.getElementById('root');
if (root) {
  const page = isPageId(root.dataset.page) ? root.dataset.page : 'inicio';
  createRoot(root).render(<React.StrictMode><App page={page} search={window.location.search}/></React.StrictMode>);
}
