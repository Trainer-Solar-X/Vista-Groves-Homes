import { Link } from 'react-router';
import PropertyImage from '../components/PropertyImage';
import { PageIntro } from '../components/Layout';
import { useFavorites } from '../context/FavoritesContext';
import { useCatalog } from '../data/Catalog';
import { formatPrice } from '../data/builderData';

export default function ComparePage() {
  const { homes, communities } = useCatalog();
  const { compareIds, toggleCompare } = useFavorites();
  const selected = compareIds.map(id => homes.find(item => item.id === id)).filter(Boolean);
  const missing = compareIds.filter(id => !selected.some(home => home.id === id));
  const fields = [
    ['Starting price', home => `${formatPrice(home.price)}${home.isPlanConcept ? ' (sample)' : ''}`], ['Bedrooms', home => home.beds], ['Bathrooms', home => home.baths],
    ['Square footage', home => `${home.isPlanConcept ? '≈ ' : ''}${home.sqft.toLocaleString()}`], ['Garage spaces', home => home.garage], ['Stories', home => home.stories],
    ['Community', home => home.offers.map(item => communities.find(community => community.slug === item.communitySlug)?.name).filter(Boolean).join(', ') || '—'],
    ['Features', home => <ul className="ps-3">{home.features.map(item => <li key={item}>{item}</li>)}</ul>],
  ];
  return <><PageIntro title="Compare homes" description="View up to three saved floor plans side by side." />
    <section className="section"><div className="container">
      {missing.map((id, index) => <div key={id} className="panel mb-3 d-flex flex-wrap align-items-center justify-content-between gap-2">
        <span>A saved plan is no longer in the catalog.</span>
        <button className="quiet-button" type="button" aria-label={`Remove unavailable plan ${index + 1}`} onClick={() => toggleCompare(id)}>Remove</button>
      </div>)}
      {selected.length ? <><div className="table-responsive" tabIndex="0" role="region" aria-label="Comparison table">
        <table className="table compare-table"><caption className="visually-hidden">Selected floor plans</caption>
          <thead><tr><th scope="col">Floor plan</th>{selected.map(home => <th scope="col" key={home.id}>
            <PropertyImage source={home.image} alt={`${home.name} exterior illustration`} />
            <Link className="text-link mt-2 d-block" to={`/homes/${home.slug}`}>{home.name}</Link>
            <button className="quiet-button" type="button" aria-label={`Remove ${home.name} from comparison`} onClick={() => toggleCompare(home.id)}>Remove</button>
          </th>)}</tr></thead><tbody>{fields.map(([label, value]) => <tr key={label}><th scope="row">{label}</th>{selected.map(home => <td key={home.id}>{value(home)}</td>)}</tr>)}</tbody>
        </table>
      </div><Link className="button button-outline mt-3" to="/homes">Browse Floor Plans</Link></> :
      <div className="empty-state"><h2>No plans selected</h2><p>Choose Compare on a floor plan to add it here.</p><Link className="button" to="/homes">Browse Floor Plans</Link></div>}
    </div></section>
  </>;
}
