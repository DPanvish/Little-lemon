import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
// Global CSS reset and app-level styles
import 'modern-normalize/modern-normalize.css';
import './index.css';
import App from './App';
import ScrollToTop from './components/layout/ScrollToTop';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      {/* Ensure window scroll resets on route change */}
      <ScrollToTop />
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Optional: measure performance (e.g., reportWebVitals(console.log))
// Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
