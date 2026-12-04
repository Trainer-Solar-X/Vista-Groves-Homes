import { MapPin } from 'lucide-react';
import { Link } from 'react-router';
import { formatPrice } from '../data/builderData';
import PropertyImage from './PropertyImage';

export default function CommunityCard({ community }) {
  const href = `/communities/${community.slug}`;
  return <article className="property-card h-100">
    <Link className="card-image-wrap d-block" to={href} aria-label={`View ${community.name}`}><PropertyImage source={community.image} alt={`${community.name} neighborhood illustration`} /></Link>
    <div className="property-body">
      <p className="eyebrow location-label"><MapPin size={15} aria-hidden="true" />{community.city}, {community.state || 'FL'}</p>
      <h3><Link to={href}>{community.name}</Link></h3>
      <p className="price-line">From {formatPrice(community.priceFrom)}</p>
      <p className="community-amenities">{community.amenities.slice(0, 3).join(' · ')}</p>
      <div className="card-actions">
        <Link className="text-link" to={href}>View Community</Link>
        {(community.conceptSitePlan || community.sitePlan) && <Link className="text-link" to={`${href}#site-plan`} aria-label={`View ${community.name} site plan`}>Site Plan</Link>}
      </div>
    </div>
  </article>;
}
