import { Link, useSearchParams } from 'react-router';
import { CardGrid, PageIntro, TourCTA } from '../components/Layout';
import HomeCard from '../components/HomeCard';
import InquiryForm from '../components/InquiryForm';
import SalesOffice from '../components/SalesOffice';
import MortgageCalculator from '../components/MortgageCalculator';
import { useCatalog } from '../data/Catalog';
import Journey from '../components/Journey';

export function InventoryPage() {
  const { communities, inventory, homes } = useCatalog();
  const [params,setParams] = useSearchParams();
  const requestedCommunity = params.get('community');
  const community = requestedCommunity === 'orlando-demo' ? 'canopyglade-grove' : requestedCommunity || '';
  const items = inventory.filter(item => !community || item.communitySlug === community);
  const cards = items.flatMap(item => {
    const home = homes.find(plan => plan.slug === item.homeSlug);
    return home ? [<HomeCard key={item.id} home={home} inventory={item} />] : [];
  });
  return <><PageIntro title="Quick move-in homes" description="Explore fictional inventory, purchase prices, and estimated completion dates for demonstration." />
    <section className="section"><div className="container"><div className="results-header">
      <p aria-live="polite">{cards.length} {cards.length === 1 ? 'home' : 'homes'}</p>
      <label>Community<select value={community} onChange={event => setParams(event.target.value ? { community: event.target.value } : {})}><option value="">All communities</option>{communities.map(item => <option key={item.id} value={item.slug}>{item.name}</option>)}</select></label>
    </div>{cards.length ? <CardGrid>{cards}</CardGrid> : <div className="empty-state"><h2>No inventory listed</h2><Link to="/homes" className="text-link">Explore Floor Plans</Link></div>}</div></section><TourCTA /></>;
}

export function AboutPage() {
  return <><PageIntro title="About Vista Grove Homes" description="A fictional home builder inspired by the way people live in Central Florida." />
    <section className="section"><div className="container two-column-layout"><div><h2>Designed around daily life</h2><p>Our sample portfolio pairs flexible layouts with neighborhoods that offer different ways to enjoy the outdoors. Compare single-story and two-story plans, explore options for a quieter work space, or make room for family and guests.</p><Link className="button" to="/communities">Explore Communities</Link></div><div className="panel"><h3>Built as a portfolio project</h3><p>Neighborhoods, home models, prices, availability, and promotions illustrate the buying experience. The locations identify Central Florida areas without specifying actual building sites.</p></div></div></section><TourCTA />
  </>;
}

export function FinancingPage() {
  const { incentives } = useCatalog();
  return <><PageIntro title="Financing your new home" description="Explore sample incentives and estimate a monthly payment as you plan your budget." />
    <section className="section"><div className="container"><MortgageCalculator /></div></section>
    {!!incentives.length && <section className="section section-soft"><div className="container"><h2>Demonstration incentives</h2>
      <div className="row g-4">{incentives.map(item => <div className="col-md-6" key={item.id}><article className="panel h-100"><h3>{item.title}</h3><p>{item.description}</p><p className="small">{item.disclaimer}</p></article></div>)}</div>
    </div></section>}
  </>;
}

export function ProcessPage() {
  return <><PageIntro title="The home buying process" description="Follow the steps from choosing a neighborhood to getting your keys." />
    <section className="section buying-process-section">
      <div className="container home-journey-layout">
        <div className="buying-process-intro">
          <h2>Start where you are.</h2>
          <p>Start with a location, a layout, or a budget. A model home tour can help you decide what matters most before you choose finishes or structural options.</p>
          <Link className="button" to="/homes">Find a Floor Plan</Link>
        </div>
        <Journey />
      </div>
    </section>
    <TourCTA />
  </>;
}

export function ContactPage() {
  const { settings } = useCatalog();
  return <><PageIntro title="Contact us" description="Ask about a floor plan, neighborhood, or the home-buying process." />
    <section className="section"><div className="container form-layout"><div><h2>How can we help?</h2>
      {settings?.contact?.description && <p>{settings.contact.description}</p>}
      {settings?.contact?.email && <p><a className="text-link" href={`mailto:${settings.contact.email}`}>{settings.contact.email}</a></p>}
      <SalesOffice /><Link className="button button-outline" to="/schedule-tour">Schedule a Tour</Link>
    </div><InquiryForm /></div></section>
  </>;
}

export function PrivacyPage() {
  return <><PageIntro title="Privacy policy" description="How this fictional home builder demonstration handles information." />
    <section className="section"><div className="container" style={{ maxWidth: '52rem' }}>
      <h2>Favorites and comparisons</h2><p>The site stores selected floor plan IDs in this browser. Remove selections on the site or clear this site’s browser storage to delete them.</p>
      <h2>Inquiry forms</h2><p>Forms are demonstrations. Entries stay on the page while you fill them out and are cleared on demo submission. They are never sent to Sanity or a lead service.</p>
      <h2>Content delivery</h2><p>If the website is configured to use Sanity, the browser requests published content and images from Sanity’s servers. The hosting provider and content service may process routine connection details to deliver the site.</p>
    </div></section>
  </>;
}
