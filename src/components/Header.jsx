import { useEffect, useRef } from 'react';
import { ChevronDown, Heart, Menu, Trees } from 'lucide-react';
import Offcanvas from 'bootstrap/js/dist/offcanvas';
import 'bootstrap/js/dist/dropdown';
import { NavLink, useLocation } from 'react-router';
import { useFavorites } from '../context/FavoritesContext';
import { useCatalog } from '../data/Catalog';
import PropertyImage from './PropertyImage';

export const homeLinks = [['Communities','/communities'], ['Floor Plans','/homes'], ['Quick Move-In Homes','/quick-move-in']];
export const builderLinks = [['Design Your Home','/design'], ['Financing','/financing'], ['About Us','/about'], ['Home Buying Process','/home-buying-process']];

export function Brand() {
  const { settings } = useCatalog();
  return <NavLink className="brand" to="/" aria-label={settings?.companyName || 'Vista Grove Homes'}>
    {settings?.logo ? <PropertyImage className="brand-image" source={settings.logo} alt="" /> : <span className="brand-mark"><Trees size={26} strokeWidth={1.35} aria-hidden="true" /></span>}
    {settings?.companyName && settings.companyName !== 'Vista Grove Homes' ? <strong>{settings.companyName}</strong> : <span><strong>Vista Grove</strong><small>HOMES</small></span>}
  </NavLink>;
}

export default function Header() {
  const { favoriteIds } = useFavorites();
  const { settings, homes } = useCatalog();
  const count = homes.filter(home => favoriteIds.includes(home.id)).length;
  const panel = useRef(null);
  const location = useLocation();
  const custom = (settings?.navigation || []).filter(link => link.url?.startsWith('/') && !link.url.startsWith('//'));
  useEffect(() => { Offcanvas.getInstance(panel.current)?.hide(); }, [location.key]);
  return <header className="site-header">
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="utility"><div className="container d-flex justify-content-between align-items-center">
      <span>New homes in Central Florida</span><div className="d-flex gap-4"><NavLink to="/compare">Compare Homes</NavLink><NavLink to="/contact">Contact Us</NavLink></div>
    </div></div>
    <div className="container header-inner">
      <Brand />
      <nav className="main-nav d-none d-xl-flex" aria-label="Primary navigation">
        <div className="dropdown"><button className="nav-trigger" type="button" data-bs-toggle="dropdown" aria-expanded="false">Find a Home <ChevronDown size={15} /></button>
          <div className="dropdown-menu">{homeLinks.map(([label, href]) => <NavLink key={href} className="dropdown-item" to={href}>{label}</NavLink>)}</div>
        </div>
        <NavLink to="/communities">Communities</NavLink><NavLink to="/homes">Floor Plans</NavLink>
        <NavLink to="/design">Design Your Home</NavLink><NavLink to="/financing">Financing</NavLink>
        <div className="dropdown"><button className="nav-trigger" type="button" data-bs-toggle="dropdown" aria-expanded="false">About Us <ChevronDown size={15} /></button>
          <div className="dropdown-menu">{[...builderLinks.slice(2), ...custom.map(link => [link.label, link.url])].map(([label, href]) => <NavLink key={href} className="dropdown-item" to={href}>{label}</NavLink>)}</div>
        </div>
      </nav>
      <div className="d-flex align-items-center gap-3">
        <NavLink className="saved-link" to="/favorites" aria-label={`Favorites, ${count} saved homes`}><Heart size={21} aria-hidden="true" /> <span>{count}</span></NavLink>
        <NavLink className="button d-none d-sm-inline-flex" to="/schedule-tour">Schedule a Tour</NavLink>
        <button className="icon-button d-xl-none" type="button" data-bs-toggle="offcanvas" data-bs-target="#mobile-nav" aria-controls="mobile-nav" aria-label="Open navigation"><Menu aria-hidden="true" /></button>
      </div>
    </div>
    <div className="offcanvas offcanvas-end" tabIndex="-1" id="mobile-nav" aria-labelledby="mobile-nav-title" ref={panel}>
      <div className="offcanvas-header"><h2 className="h4 mb-0" id="mobile-nav-title">Explore Vista Grove</h2><button className="btn-close" type="button" data-bs-dismiss="offcanvas" aria-label="Close navigation" /></div>
      <nav className="offcanvas-body mobile-nav" aria-label="Mobile navigation">
        {[...homeLinks,...builderLinks,['Favorites','/favorites'],['Compare Homes','/compare'],['Contact Us','/contact'],...custom.map(link => [link.label,link.url])].map(([label,href]) => <NavLink key={href} to={href}>{label}</NavLink>)}
        <NavLink className="button mt-3" to="/schedule-tour">Schedule a Tour</NavLink>
      </nav>
    </div>
  </header>;
}
