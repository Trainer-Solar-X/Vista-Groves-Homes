import CommunityCard from '../components/CommunityCard';
import { Listing, priceFields, unique } from '../components/Listing';
import { useCatalog } from '../data/Catalog';
import { searchCommunities } from '../data/search';

export default function CommunitiesPage() {
  const { communities } = useCatalog();
  const fields = [
    ['city','Location',unique(communities.map(item => item.city))],
    ...priceFields,
    ['type','Home type',unique(communities.flatMap(item => item.types))],
    ['status','Community status',unique(communities.map(item => item.status))],
    ['amenity','Amenity',unique(communities.flatMap(item => item.amenities))],
  ];
  return <Listing title="New home communities" description="Compare Central Florida neighborhoods by location, starting price, and amenities." noun={['community','communities']}
    fields={fields} search={params => searchCommunities(communities, params)} render={community => <CommunityCard key={community.id} community={community} />} />;
}
