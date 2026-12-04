import { Link } from 'react-router';
import { Brand, homeLinks, builderLinks } from './Header';
import { useCatalog } from '../data/Catalog';

export default function Footer() {
  const { settings } = useCatalog();
  return <footer className="site-footer"><div className="container">
    <div className="row g-4">
      <div className="col-12 col-lg-5"><Brand /><p className="mt-3">{settings?.footer || 'A Better Place to Call Home.'}</p><p>Fictional Central Florida home builder.</p></div>
      <div className="col-6 col-lg"><h2>Find a Home</h2>{homeLinks.map(([label,url]) => <Link key={url} to={url}>{label}</Link>)}</div>
      <div className="col-6 col-lg"><h2>Plan Your Move</h2>{builderLinks.map(([label,url]) => <Link key={url} to={url}>{label}</Link>)}</div>
      <div className="col-6 col-lg"><h2>Get in Touch</h2><Link to="/contact">Contact Us</Link><Link to="/schedule-tour">Schedule a Tour</Link>
        {settings?.contact?.email && <a href={`mailto:${settings.contact.email}`}>{settings.contact.email}</a>}
        {settings?.contact?.phone && <a href={`tel:${settings.contact.phone}`}>{settings.contact.phone}</a>}
        {(settings?.social || []).filter(link => link.url?.startsWith('https://')).map(link => <a key={link.url} href={link.url}>{link.label}</a>)}
      </div>
    </div>
    <div className="footer-base"><span>© {new Date().getFullYear()} Vista Grove Homes</span><Link to="/privacy">Privacy Policy</Link></div>
  </div></footer>;
}
