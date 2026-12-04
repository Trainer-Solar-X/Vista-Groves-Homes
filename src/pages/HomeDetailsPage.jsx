import { useState } from 'react';
import { Armchair, BedDouble, CarFront, ChefHat, Heart, House, Layers, Umbrella } from 'lucide-react';
import { Link, useParams, useSearchParams } from 'react-router';
import { CompareButton, HomeSpecs } from '../components/HomeCard';
import { Breadcrumb, Metadata } from '../components/Layout';
import FloorPlanViewer from '../components/FloorPlanViewer';
import MortgageCalculator from '../components/MortgageCalculator';
import Gallery from '../components/Gallery';
import { useCatalog } from '../data/Catalog';
import { imageUrl } from '../data/sanity';
import { sampleElevations } from '../data/design';
import { formatPrice } from '../data/builderData';
import { useFavorites } from '../context/FavoritesContext';
import NotFoundPage from './NotFoundPage';

const planFeatureIcons = [
  [/lanai|patio|porch|outdoor/i, Umbrella], [/loft|upstairs/i, Layers],
  [/kitchen|pantry/i, ChefHat], [/garage/i, CarFront], [/bed|suite/i, BedDouble], [/flex|study|office|bonus/i, Armchair],
];

function HomeDetails({ home, community, offer }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const [elevationIndex, setElevationIndex] = useState(0);
  const elevations = home.elevations?.length ? home.elevations : sampleElevations;
  const elevation = elevations[elevationIndex] || elevations[0];
  const photos = [...new Set([elevation.image || home.image, ...(home.gallery || [])].filter(Boolean))];
  const price = offer?.price ?? home.price;
  const tourParams = new URLSearchParams({ model: home.slug });
  if (community) tourParams.set('community', community.slug);
  return <>
    <Metadata title={home.name} description={home.description} seo={home.seo} image={imageUrl(home.image,1200)} />
    <section className="section section-soft pt-3"><div className="container"><Breadcrumb parent={['Floor Plans','/homes']} current={home.name} />
      <div className="home-detail-grid">
        <div><Gallery key={elevationIndex} images={photos} label={`${home.name} exterior`} eager />
          <fieldset className="elevation-options mt-3"><legend className="h6">Exterior elevation</legend>
            <div className="d-flex flex-wrap gap-2">{elevations.map((item, index) => <button type="button" key={item.name} aria-pressed={index === elevationIndex} onClick={() => setElevationIndex(index)}>{item.name}</button>)}</div>
            {!elevation.image && <p className="small mt-2 mb-0">Conceptual selection. The image shows the model’s reference exterior.</p>}
          </fieldset>
        </div>
        <div>
          {community && <Link className="eyebrow text-link" to={`/communities/${community.slug}`}>{community.name} · {community.city}</Link>}
          <h1 className="mt-2">{home.name}</h1><p className="price-line">{home.isPlanConcept ? 'Sample price ' : 'From '}{formatPrice(price)}</p>
          {home.isPlanConcept && <p className="small">Concept plan. Pricing and community availability are for demonstration.</p>}
          <HomeSpecs home={home} stories /><p>{home.description}</p>
          {home.offers.length > 1 && <div className="mb-3"><h2 className="h5">Community pricing</h2><ul>{home.offers.map(item => <li key={item.communitySlug}><Link className="text-link" to={`?community=${encodeURIComponent(item.communitySlug)}`}>{item.communityName || item.communitySlug} · {formatPrice(item.price)}</Link>{item.availability && ` · ${item.availability}`}</li>)}</ul></div>}
          <div className="button-row"><Link className="button" to={`/schedule-tour?${tourParams}`}>Schedule a Tour</Link>
            <button className="button button-outline" type="button" aria-label={`Save ${home.name}`} aria-pressed={isFavorite(home.id)} onClick={() => toggleFavorite(home.id)}><Heart size={18} fill={isFavorite(home.id) ? 'currentColor' : 'none'} aria-hidden="true" />{isFavorite(home.id) ? 'Saved' : 'Save Home'}</button>
            <CompareButton home={home} />
          </div>
        </div>
      </div>
    </div></section>
    <section className="section model-plan-section" id="floor-plan" aria-labelledby="floor-plan-heading"><div className="container">
      <h2 className="model-plan-heading" id="floor-plan-heading">Explore the {home.name.replace(/^The /i, '')} floor plan</h2>
      <div className="model-plan-layout">
        <aside className="model-plan-highlights" aria-label="Plan highlights">
          <h3>Plan highlights</h3>
          <ul className="model-feature-list">{home.features.map(item => {
            const Icon = planFeatureIcons.find(([pattern]) => pattern.test(item))?.[1] || House;
            return <li key={item}><Icon size={25} strokeWidth={1.5} aria-hidden="true" /><span>{item}</span></li>;
          })}</ul>
          {!!home.structuralOptions?.length && <div className="model-structural-options">
            <h4>Structural options</h4>
            <ul>{home.structuralOptions.map(item => <li key={item.name}>
              {item.name}{item.price > 0 && ` (+${formatPrice(item.price)})`}
              {item.description && <p>{item.description}</p>}
            </li>)}</ul>
          </div>}
          <Link className="button model-personalize" to={`/design?model=${home.slug}`}>Personalize This Plan</Link>
        </aside>
        <FloorPlanViewer home={home} />
      </div>
    </div></section>
    <section className="section section-soft"><div className="container"><MortgageCalculator key={price} price={price} /></div></section>
  </>;
}

export default function HomeDetailsPage() {
  const { homeSlug } = useParams();
  const [params] = useSearchParams();
  const { homes, communities } = useCatalog();
  const home = homes.find(item => item.slug === homeSlug);
  if (!home) return <NotFoundPage />;
  const offer = home.offers.find(item => item.communitySlug === params.get('community')) || home.offers[0];
  return <HomeDetails key={home.id} home={home} offer={offer} community={communities.find(item => item.slug === offer?.communitySlug)} />;
}
