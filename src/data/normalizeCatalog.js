import { demoCatalog } from './localCatalog.js';

const activeOffer = (item, date) => item?.active === true
  && (!item.startDate || item.startDate <= date)
  && (!item.expirationDate || item.expirationDate >= date);

export function normalizeCatalog(data, date = new Date().toISOString().slice(0, 10)) {
  const validCommunities = (data?.communities || []).filter(item => item.name && item.city && Number.isFinite(item.priceFrom));
  const communities = validCommunities.map(item => {
    const local = demoCatalog.communities.find(entry => entry.slug === item.slug);
    return { ...item, id: local?.id ?? item._id, image: item.image || local?.image,
      gallery: item.gallery?.length ? item.gallery : [item.image || local?.image].filter(Boolean),
      state: item.state || 'FL', status: item.status || 'Contact for availability', types: item.types || ['Single-family'], amenities: item.amenities || [] };
  });
  const communitySlugs = new Set(communities.map(item => item.slug));
  const offersByPlan = new Map();
  for (const offer of data?.offers || []) {
    if (!offer.homeSlug || !communitySlugs.has(offer.communitySlug) || !Number.isFinite(offer.price)) continue;
    const offers = offersByPlan.get(offer.homeSlug) || [];
    offers.push({ ...offer, incentives: (offer.incentives || []).filter(item => activeOffer(item, date)) });
    offersByPlan.set(offer.homeSlug, offers);
  }
  const homes = (data?.plans || []).flatMap(item => {
    const offers = (offersByPlan.get(item.slug) || []).sort((a,b) => a.price - b.price);
    if (!offers.length || !item.name || ![item.beds,item.baths,item.sqft,item.stories,item.garage].every(Number.isFinite)) return [];
    const local = demoCatalog.homes.find(entry => entry.slug === item.slug);
    return [{ ...item, offers, id: local?.id ?? item._id, price: offers[0].price, communitySlug: offers[0].communitySlug,
      type: item.type || 'Single-family', image: item.image || local?.image, features: item.features || [] }];
  });
  if (!communities.length || !homes.length) return demoCatalog;
  const homeSlugs = new Set(homes.map(item => item.slug));
  const formatDate = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  const inventory = (data.inventory || []).filter(item => homeSlugs.has(item.homeSlug) && communitySlugs.has(item.communitySlug) && item.id && Number.isFinite(item.price)).map(item => {
    const completion = Date.parse(item.completionDate);
    return { ...item, available: Number.isFinite(completion) ? `Estimated ${formatDate.format(completion)}` : '' };
  });
  const idByDocument = new Map([...communities, ...homes].map(item => [item._id, item.id]));
  const homepage = data.homepage ? {
    ...data.homepage,
    communities: (data.homepage.communities || []).map(id => idByDocument.get(id)).filter(Boolean),
    plans: (data.homepage.plans || []).map(id => idByDocument.get(id)).filter(Boolean),
    promotions: (data.homepage.promotions || []).filter(item => activeOffer(item, date)),
  } : null;
  return { communities, homes, inventory, homepage, settings: data.settings,
    incentives: (data.incentives || []).filter(item => activeOffer(item, date)) };
}
