import { Link, useParams } from 'react-router';
import HomeCard, { InventoryCards } from '../components/HomeCard';
import Gallery from '../components/Gallery';
import CommunitySitePlan, { CommunityAmenities } from '../components/CommunitySitePlan';
import CommunitySectionNav from '../components/CommunitySectionNav';
import InquiryForm from '../components/InquiryForm';
import { Breadcrumb, CardGrid, Metadata, SectionHeading } from '../components/Layout';
import PropertyImage from '../components/PropertyImage';
import { useCatalog } from '../data/Catalog';
import { imageUrl } from '../data/sanity';
import { formatPrice } from '../data/builderData';
import NotFoundPage from './NotFoundPage';


export default function CommunityDetailsPage() {
  const { communitySlug } = useParams();
  const { communities, homes, inventory, incentives } = useCatalog();
  const community = communities.find(item => item.slug === communitySlug);
  if (!community) return <NotFoundPage />;
  const plans = homes.flatMap(home => {
    const offer = home.offers.find(item => item.communitySlug === communitySlug);
    return offer ? [{ ...home, ...offer }] : [];
  });
  const availableHomes = inventory.filter(item => item.communitySlug === communitySlug);
  const offers = incentives.filter(item => !item.communities?.length || item.communities.includes(communitySlug));
  const tour = `/schedule-tour?community=${encodeURIComponent(communitySlug)}`;
  return <>
    <Metadata title={community.name} description={community.description} seo={community.seo} image={imageUrl(community.image,1200)} />
    <div className="page-intro"><div className="container"><Breadcrumb parent={['Communities','/communities']} current={community.name} />
      <p className="eyebrow">{community.city}, {community.state} · {community.status}</p><h1>{community.name}</h1>
      <p className="price-line">Homes from {formatPrice(community.priceFrom)}</p>
      <div className="button-row mt-3"><Link className="button" to={tour}>Schedule a Tour</Link><a className="button button-outline" href="#request-information">Request Information</a></div>
    </div></div>
    <PropertyImage className="detail-image" source={community.image} alt={`${community.name} neighborhood illustration`} eager sizes="100vw" />
    <CommunitySectionNav key={communitySlug} communitySlug={communitySlug} />
    <section className="section" id="overview"><div className="container two-column-layout">
      <div><h2>Life at {community.name}</h2><p>{community.description}</p>
        {!!community.nearby?.length && <><h3>Nearby places</h3><ul>{community.nearby.map(place => <li key={place}>{place}</li>)}</ul></>}
        {!!offers.length && <><h3>Community incentives</h3>{offers.map(item => <div key={item.id}><strong>{item.title}</strong><p>{item.description}</p><p className="small">{item.disclaimer}</p></div>)}</>}
      </div><div><h3>Community gallery</h3><Gallery key={community.slug} images={community.gallery} label={community.name} /></div>
    </div></section>
    <section className="section section-soft" id="floor-plans"><div className="container"><SectionHeading title={plans.some(home => home.isPlanConcept) ? 'New Plan Collection' : 'Available floor plans'} />
      {plans.length ? <CardGrid>{plans.map(home => <HomeCard key={home.id} home={home} />)}</CardGrid> : <p>No plans are listed for this community.</p>}
      {plans.filter(home => home.incentives?.length).map(home => <div className="mt-3" key={home.id}><h3>{home.name} incentives</h3><ul>{home.incentives.map(item => <li key={item.id}>{item.title}. {item.disclaimer}</li>)}</ul></div>)}
    </div></section>
    <section className="section" id="available-homes"><div className="container"><SectionHeading title="Quick move-in homes" /><p>Inventory and estimated availability are demonstration data.</p><InventoryCards items={availableHomes} Grid={CardGrid} /></div></section>
    <section className="section section-soft community-site-section"><div className="container">
      <div id="site-plan">
        <div className="community-site-heading"><h2>{community.name}</h2><p>Explore the site plan</p></div>
        <CommunitySitePlan community={community} inventory={availableHomes} />
      </div>
      <CommunityAmenities amenities={community.amenities} />
    </div></section>
    <section className="section" id="request-information"><div className="container form-layout"><div><h2>Request information</h2><p>Explore the inquiry experience for {community.name}.</p><Link className="text-link" to={tour}>Schedule a Tour</Link></div><InquiryForm key={communitySlug} community={communitySlug} /></div></section>
  </>;
}
