import { Link } from 'react-router';
import { useCatalog } from '../data/Catalog';
import { imageUrl } from '../data/sanity';
import { PropertyFigure } from './PropertyImage';

export function Metadata({ title, description, image, seo }) {
  const { settings } = useCatalog();
  const brand = settings?.companyName || 'Vista Grove Homes';
  const name = seo?.title || (title ? `${title} | ${brand}` : settings?.seo?.title || brand);
  const socialImage = imageUrl(seo?.image, 1200) || image || imageUrl(settings?.seo?.image, 1200) || '/images/hero.svg';
  const absoluteImage = typeof window === 'undefined' ? socialImage : new URL(socialImage, window.location.origin).href;
  const summary = seo?.description || description || settings?.seo?.description || 'Explore new homes, neighborhoods, and floor plans in Central Florida.';
  return <>
    <title>{name}</title><meta name="description" content={summary} />
    <meta property="og:title" content={name} /><meta property="og:description" content={summary} />
    <meta property="og:type" content="website" /><meta property="og:image" content={absoluteImage} />
  </>;
}

export function Breadcrumb({ parent, current }) {
  return <nav className="breadcrumbs" aria-label="Breadcrumb"><Link to="/">Home</Link>
    {parent && <><span aria-hidden="true">/</span><Link to={parent[1]}>{parent[0]}</Link></>}
    <span aria-hidden="true">/</span><span aria-current="page">{current}</span></nav>;
}

export function PageIntro({ title, description, eyebrow = 'Vista Grove Homes' }) {
  return <div className="page-intro"><div className="container">
    <Metadata title={title} description={description} /><Breadcrumb current={title} />
    <p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{description && <p className="intro-copy">{description}</p>}
  </div></div>;
}

export function SectionHeading({ title, eyebrow, link }) {
  return <div className="section-heading"><div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2>{title}</h2></div>
    {link && <Link className="text-link" to={link[1]}>{link[0]}</Link>}</div>;
}

export function CardGrid({ children, compact = false }) {
  return <div className={`row g-4 row-cols-1 row-cols-sm-2 ${compact ? 'row-cols-xl-2' : 'row-cols-lg-3'}`}>
    {children.map(child => <div className="col" key={child.key}>{child}</div>)}
  </div>;
}

export function TourCTA({ image }) {
  if (image) return <section className="cta-section cta-feature"><div className="container process-grid">
    <PropertyFigure className="mb-0" source={image} />
    <div><p className="eyebrow">Visit a model home</p><h2>Picture yourself here.</h2><p>Walk through a model, get a feel for the rooms, and explore finishes in person.</p>
      <Link className="button button-gold" to="/schedule-tour">Schedule a Tour</Link>
    </div>
  </div></section>;

  return <section className="cta-section"><div className="container cta-inner">
    <div><p className="eyebrow">Come see for yourself</p><h2>Make yourself at home.</h2><p>Walk through a model and picture your life here.</p></div>
    <Link className="button button-gold" to="/schedule-tour">Schedule a Tour</Link>
  </div></section>;
}
