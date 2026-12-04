import { useCatalog } from '../data/Catalog';

export default function SalesOffice() {
  const { salesOffice } = useCatalog();
  if (!salesOffice) return null;

  return <section className="panel my-3" aria-label="Demo sales office">
    <h3>Visit the sales office</h3>
    <address className="mb-2">Vista Grove Homes Sales Office<br />{salesOffice.street}<br />{salesOffice.city}, {salesOffice.state}</address>
    <p className="small mb-0">Fictional address for the website demo. No in-person visits.</p>
  </section>;
}
