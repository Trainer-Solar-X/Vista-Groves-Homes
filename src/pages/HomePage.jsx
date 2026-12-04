import { HeartHandshake, House, Leaf, MapPin, Search, SlidersHorizontal } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import CommunityCard from '../components/CommunityCard';
import Journey from '../components/Journey';
import HomeCard, { InventoryCards } from '../components/HomeCard';
import { CardGrid, Metadata, SectionHeading, TourCTA } from '../components/Layout';
import PropertyImage, { PropertyFigure } from '../components/PropertyImage';
import { conceptHero, interiorConcept, landscapeConcept, patioConcept } from '../data/conceptImages';
import { useCatalog } from '../data/Catalog';
import { imageUrl } from '../data/sanity';

const benefits = [
  [House, 'Thoughtful floor plans', 'Flexible rooms, generous kitchens, and space to gather.'],
  [Leaf, 'Energy-conscious design', 'Efficient lighting and options for energy-saving features.'],
  [SlidersHorizontal, 'Room to personalize', 'Make the home yours with finishes and structural options.'],
  [MapPin, 'Central Florida locations', 'Explore neighborhoods from Winter Garden to Lake Nona.'],
  [HeartHandshake, 'A simpler buying journey', 'Know what to expect from your first visit through closing.'],
];

function SearchPanel() {
  const { communities, homes } = useCatalog();
  const navigate = useNavigate();
  function search(event) {
    event.preventDefault();
    const values = [...new FormData(event.currentTarget)].filter(([, value]) => value);
    navigate({ pathname: '/homes', search: new URLSearchParams(values).toString() });
  }
  return <div className="container search-wrap"><form className="search-panel" action="/homes" onSubmit={search} aria-label="Find your new home">
    <label>Location<select name="city"><option value="">All locations</option>{[...new Set(communities.map(item => item.city))].map(city => <option key={city}>{city}</option>)}</select></label>
    <label>Min. price<input name="minPrice" type="number" min="0" step="any" placeholder="No minimum" /></label>
    <label>Max. price<input name="maxPrice" type="number" min="0" step="any" placeholder="No maximum" /></label>
    <label>Home type<select name="type"><option value="">Any type</option>{[...new Set(homes.map(home => home.type))].map(type => <option key={type}>{type}</option>)}</select></label>
    <label>Bedrooms<select name="beds"><option value="">Any bedrooms</option>{[2,3,4,5].map(beds => <option key={beds} value={beds}>{beds}+</option>)}</select></label>
    <button className="button" type="submit"><Search size={18} aria-hidden="true" /> Search Homes</button>
  </form></div>;
}

export default function HomePage() {
  const { communities, homes, inventory, homepage, incentives } = useCatalog();
  const selectFeatured = (items, ids) => ids?.length ? ids.map(id => items.find(item => item.id === id)).filter(Boolean) : items.slice(0, 3);
  const featuredCommunities = selectFeatured(communities.filter(item => item.featured !== false || homepage?.communities?.includes(item.id)), homepage?.communities);
  const hero = homepage?.heroImage || conceptHero;
  const homepagePlans = homes.filter(home => !home.isPlanConcept);
  const featuredModelSlugs = ['the-valencia', 'the-juniper', 'the-oakmont'];
  const popularPlans = selectFeatured(homepagePlans, homepage?.plans?.length ? homepage.plans
    : featuredModelSlugs.map(slug => homepagePlans.find(home => home.slug === slug)?.id).filter(Boolean));
  const offer = homepage?.promotions?.[0] || incentives[0];
  const intro = homepage?.supportingText || 'Find thoughtfully designed new homes in Central Florida, with flexible floor plans and neighborhoods made for everyday living.';
  const sections = Object.fromEntries((homepage?.sections || []).map(section => [section.key, section]));
  return <>
    <Metadata description={intro} image={imageUrl(hero, 1200)} />
    <section className="hero">
      <PropertyImage className="hero-image" source={hero} alt="Vista Grove Homes exterior" eager sizes="(min-width: 992px) 65vw, 100vw" />
      <div className="container hero-content"><div className="hero-copy">
        <p className="eyebrow">New homes in Central Florida</p>
        <h1>{homepage?.heroHeadline || 'A Better Place to Call Home.'}</h1><p className="hero-description">{intro}</p>
        <div className="button-row"><Link className="button button-gold" to="/homes">Find Your New Home</Link><Link className="button button-secondary" to="/communities">Explore Communities</Link></div>
      </div></div>
      {hero.caption && <span className="hero-image-caption">{hero.caption}</span>}
    </section>
    <SearchPanel />
    <section className="section"><div className="container">
      <SectionHeading eyebrow="Featured communities" title={sections.communities?.title || 'Find your place in Florida.'} link={['View All Communities','/communities']} />
      {sections.communities?.text && <p>{sections.communities.text}</p>}
      <CardGrid>{featuredCommunities.map(community => <CommunityCard key={community.id} community={community} />)}</CardGrid>
    </div></section>
    <section className="section section-soft"><div className="container"><SectionHeading eyebrow="Quick move-in homes" title={sections.inventory?.title || 'A shorter path to move-in.'} link={['View Quick Move-In Homes','/quick-move-in']} />
      <p>{sections.inventory?.text || 'Explore sample inventory and estimated availability.'} All listings and payment estimates are for demonstration.</p>
      <InventoryCards items={selectFeatured(inventory, homepage?.inventory)} Grid={CardGrid} />
    </div></section>
    <section className="section"><div className="container"><SectionHeading eyebrow="Popular floor plans" title={sections.plans?.title || 'Designed for everyday life.'} link={['View All Floor Plans','/homes']} />
      {sections.plans?.text && <p>{sections.plans.text}</p>}
      <CardGrid>{popularPlans.map(home => <HomeCard key={home.id} home={home} />)}</CardGrid>
    </div></section>
    <section className="section section-soft home-editorial"><div className="container lifestyle-grid">
      <div className="lifestyle-copy">
        <p className="eyebrow">Life in Central Florida</p><h2>Room to live outdoors.</h2>
        <p>Catch up with friends on the lanai or spend the afternoon on a neighborhood trail. Explore communities in Winter Garden, Lake Nona, and Clermont to find the setting that fits your routine.</p>
        <Link className="text-link" to="/communities">Explore Communities</Link>
      </div>
      <PropertyFigure className="lifestyle-image mb-0" source={patioConcept} />
      <PropertyFigure className="lifestyle-image mb-0" source={landscapeConcept} />
    </div></section>
    <section className="section section-sage home-editorial home-card-section"><div className="container">
      <SectionHeading title={sections.why?.title || 'Why Vista Grove Homes'} />
      {sections.why?.text && <p>{sections.why.text}</p>}
      <div className="benefit-grid">
        {benefits.map(([Icon,title,copy]) => <div key={title} className="benefit">
          <div className="benefit-content">
            <div className="benefit-title"><Icon size={20} strokeWidth={1.7} aria-hidden="true" /><h3>{title}</h3></div>
            <p>{copy}</p>
          </div>
        </div>)}
      </div>
    </div></section>
    <section className="section home-editorial home-card-section"><div className="container home-journey-layout">
      <div>
        <h2>{sections.journey?.title || 'From first visit to closing.'}</h2>
        <p>{sections.journey?.text || 'See what happens at each stage of building and buying your new home.'}</p>
        <Link className="text-link" to="/home-buying-process">Explore the Buying Process</Link>
      </div>
      <Journey />
    </div></section>
    {offer && <section className="section section-soft"><div className="container process-grid"><PropertyImage className="promo-image" source={offer.image || '/images/lakeview.svg'} alt="Illustrated neighborhood streetscape" /><div><p className="eyebrow">Demonstration incentive</p><h2>{offer.title}</h2><p>{offer.description}</p><p className="small">{offer.disclaimer}</p><Link className="button button-outline" to="/financing">Explore Financing</Link></div></div></section>}
    <TourCTA image={interiorConcept} />
  </>;
}
