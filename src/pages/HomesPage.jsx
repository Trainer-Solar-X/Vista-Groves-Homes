import { useSearchParams } from 'react-router';
import HomeCard from '../components/HomeCard';
import { Listing, priceFields, unique } from '../components/Listing';
import { useCatalog } from '../data/Catalog';
import { searchHomes } from '../data/search';

export default function HomesPage() {
  const { homes, communities } = useCatalog();
  const [params, setParams] = useSearchParams();
  const community = communities.find(item => item.slug === params.get('community'))
    || communities.find(item => item.city === params.get('city'))
    || communities[0];

  function selectCommunity(event) {
    const next = new URLSearchParams(params);
    next.set('community', event.target.value);
    next.delete('city');
    setParams(next);
  }

  function searchCommunity(filters) {
    if (!community) return [];
    const scopedFilters = new URLSearchParams(filters);
    scopedFilters.set('community', community.slug);
    scopedFilters.delete('city');
    return searchHomes(homes, communities, scopedFilters);
  }
  const specs = key => unique(homes.map(home => home[key]));
  const fields = [
    ...priceFields,
    ['type','Home type',specs('type')],
    ['beds','Minimum bedrooms',specs('beds')],
    ['baths','Minimum bathrooms',specs('baths')],
    ['sqft','Minimum square footage'], ['maxSqft','Maximum square footage'],
    ['stories','Stories',specs('stories')],
    ['garage','Minimum garage spaces',specs('garage')],
  ];
  return <Listing dense title="Explore our floor plans" description="Choose a community, then filter its floor plans by layout and price. Save your favorites or compare up to three designs." noun={['floor plan','floor plans']}
    fields={fields} extraSort={ [['sqft','Square footage, largest first'],['beds','Bedrooms, most first']] }
    scopeTitle={community?.name}
    scopeControl={community && <label className="floor-plan-community">Community
      <select value={community.slug} onChange={selectCommunity}>
        {communities.map(item => <option key={item.slug} value={item.slug}>{item.name} · {item.city}</option>)}
      </select>
    </label>}
    resetParams={community ? { community: community.slug } : {}}
    search={searchCommunity} render={home => <HomeCard key={home.id} home={home} />} />;
}
