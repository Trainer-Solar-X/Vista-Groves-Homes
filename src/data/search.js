const matches = (params, key, value) => !params.get(key) || params.get(key) === String(value);
const min = (params, key, value) => !params.get(key) || value >= Number(params.get(key));
const max = (params, key, value) => !params.get(key) || value <= Number(params.get(key));

function sortItems(items, sort, priceKey) {
  const options = {
    price: (a,b) => a[priceKey] - b[priceKey],
    priceDesc: (a,b) => b[priceKey] - a[priceKey],
    sqft: (a,b) => b.sqft - a.sqft,
    beds: (a,b) => b.beds - a.beds,
    name: (a,b) => a.name.localeCompare(b.name),
  };
  return Object.hasOwn(options, sort) ? items.toSorted(options[sort]) : items;
}

export function searchCommunities(communities, params) {
  return sortItems(communities.filter(item => matches(params, 'city', item.city)
    && min(params, 'minPrice', item.priceFrom) && max(params, 'maxPrice', item.priceFrom)
    && (!params.get('type') || item.types.includes(params.get('type')))
    && matches(params, 'status', item.status)
    && (!params.get('amenity') || item.amenities.includes(params.get('amenity')))), params.get('sort'), 'priceFrom');
}

export function searchHomes(homes, communities, params) {
  const results = homes.flatMap(home => {
    if (!matches(params, 'type', home.type) || !min(params, 'beds', home.beds)
      || !min(params, 'baths', home.baths) || !min(params, 'sqft', home.sqft)
      || !max(params, 'maxSqft', home.sqft) || !matches(params, 'stories', home.stories)
      || !min(params, 'garage', home.garage)) return [];
    const offers = (home.offers || [{ communitySlug: home.communitySlug, price: home.price }])
      .filter(offer => matches(params, 'community', offer.communitySlug)
        && matches(params, 'city', communities.find(item => item.slug === offer.communitySlug)?.city)
        && min(params, 'minPrice', offer.price) && max(params, 'maxPrice', offer.price));
    const offer = offers.toSorted((a,b) => a.price - b.price)[0];
    return offer ? [{ ...home, ...offer }] : [];
  });
  return sortItems(results, params.get('sort'), 'price');
}
