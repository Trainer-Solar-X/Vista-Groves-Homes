import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App';
import { CatalogProvider } from './data/Catalog';
import { FavoritesProvider } from './context/FavoritesContext';
import '@fontsource/dm-sans/latin-400.css';
import '@fontsource/dm-sans/latin-700.css';
import '@fontsource/instrument-serif/latin-400.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles.scss';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter useTransitions={false}>
      <FavoritesProvider>
        <CatalogProvider><App /></CatalogProvider>
      </FavoritesProvider>
    </BrowserRouter>
  </StrictMode>,
);
