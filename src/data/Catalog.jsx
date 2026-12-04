import { createContext, useContext, useEffect, useState } from 'react';
import { demoCatalog } from './localCatalog';
import { loadCatalog } from './sanity';

const CatalogContext = createContext(demoCatalog);
let catalogRequest;

export function CatalogProvider({ children }) {
  const [catalog, setCatalog] = useState(import.meta.env.VITE_SANITY_PROJECT_ID ? null : demoCatalog);
  useEffect(() => {
    let mounted = true;
    catalogRequest ??= loadCatalog();
    catalogRequest.then(data => { if (mounted) setCatalog(data); });
    return () => { mounted = false; };
  }, []);
  return catalog ? <CatalogContext.Provider value={catalog}>{children}</CatalogContext.Provider> :
    <main className="container py-5"><p role="status">Loading the Vista Grove catalog…</p></main>;
}

export function useCatalog() {
  return useContext(CatalogContext);
}
