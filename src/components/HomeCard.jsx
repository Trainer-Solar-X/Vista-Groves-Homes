import { Bath, BedDouble, CarFront, Columns2, Heart, Maximize } from 'lucide-react';
import { Link } from 'react-router';
import { formatPrice } from '../data/builderData';
import { useCatalog } from '../data/Catalog';
import { useFavorites } from '../context/FavoritesContext';
import { estimateMonthly, sampleMortgage } from '../data/mortgage';
import PropertyImage from './PropertyImage';

export function HomeSpecs({ home, stories = false }) {
  const area = `${home.isPlanConcept ? '≈ ' : ''}${home.sqft.toLocaleString()} sq ft`;
  return <ul className="spec-row">
    {[[BedDouble, `${home.beds} beds`], [Bath, `${home.baths} baths`], [Maximize, area], [CarFront, `${home.garage}-car garage`]].map(([Icon,label]) =>
      <li key={label}><Icon size={17} aria-hidden="true" />{label}</li>)}
    {stories && <li>{home.stories} {home.stories === 1 ? 'story' : 'stories'}</li>}
  </ul>;
}

export function CompareButton({ home }) {
  const { compareIds, toggleCompare } = useFavorites();
  const selected = compareIds.includes(home.id);
  return <button type="button" className="quiet-button" aria-pressed={selected} aria-label={`Compare ${home.name}`} disabled={!selected && compareIds.length >= 3} onClick={() => toggleCompare(home.id)}>
    <Columns2 size={17} aria-hidden="true" />{selected ? 'Added to Compare' : 'Compare'}
  </button>;
}

export default function HomeCard({ home, inventory }) {
  const catalog = useCatalog();
  const community = catalog.communities.find(item => item.slug === (inventory ? inventory.communitySlug : home.communitySlug));
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(home.id);
  const price = inventory?.price ?? home.price;
  const address = inventory?.address;
  const image = inventory?.images?.[0] || home.image;
  const caption = image?.caption || (typeof image === 'string' && image.endsWith('.svg') ? 'Illustrative rendering' : '');
  const path = `/homes/${home.slug}`;
  const href = community ? `${path}?community=${encodeURIComponent(community.slug)}` : path;
  return <article className="property-card h-100" id={inventory ? `inventory-${inventory.id}` : undefined}>
    <div className="card-image-wrap" data-image-alignment={image?.cardAlignment}>
      <Link to={href} aria-label={`View ${home.name} floor plan`}><PropertyImage source={image} alt={`${home.name} exterior illustration`} /></Link>
      {inventory && <span className="inventory-label">Demo inventory</span>}
      <button className="favorite-button" type="button" aria-label={`Save ${home.name}`} aria-pressed={favorite} onClick={() => toggleFavorite(home.id)}><Heart size={20} fill={favorite ? 'currentColor' : 'none'} aria-hidden="true" /></button>
    </div>
    {caption && <p className="image-caption card-image-caption">{caption}</p>}
    <div className="property-body">
      <p className="eyebrow">{inventory && community ? <Link className="text-link" to={`/communities/${community.slug}`}>{community.name}</Link> : community?.name || (address ? `${address.city}, ${address.state}` : home.isPlanConcept ? 'Concept floor plan' : 'Central Florida')}</p>
      <h3><Link to={href}>{home.name}</Link></h3>
      {address && <p className="small mb-2">{address.street}, {address.city}, {address.state}<br /><span className="text-secondary">Fictional address</span></p>}
      <p className="price-line">{home.isPlanConcept ? 'Sample price ' : inventory ? '' : 'From '}{formatPrice(price)}</p>
      {inventory && <><p className="small mb-1">Illustrative estimate {formatPrice(estimateMonthly(sampleMortgage(price)).total)}/mo</p><p className="small mb-1">{inventory.status}{inventory.lot && ` · Lot ${inventory.lot}`}{inventory.available && ` · ${inventory.available}`}</p>
        {inventory.upgrades?.length > 0 && <p className="small mb-1">{inventory.upgrades.join(' · ')}</p>}</>}
      <HomeSpecs home={home} />
      <div className="card-actions"><Link className="text-link" to={href}>View Floor Plan</Link><CompareButton home={home} /></div>
    </div>
  </article>;
}

export function InventoryCards({ items, Grid }) {
  const { homes } = useCatalog();
  const cards = items.flatMap(item => {
    const home = homes.find(entry => entry.slug === item.homeSlug);
    return home ? [<HomeCard key={item.id} home={home} inventory={item} />] : [];
  });
  return cards.length ? <Grid>{cards}</Grid> : <p>No quick move-in homes are listed.</p>;
}
