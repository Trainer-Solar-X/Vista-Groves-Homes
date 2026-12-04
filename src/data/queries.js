const communityFields = `_id, name, "slug": slug.current, city, region, state, priceFrom, status, description,
  "image": mainImage, gallery, amenities, sitePlan, coordinates, nearby, types, featured, seo`;
const planFields = `_id, name, "slug": slug.current, description, beds, baths, sqft, stories, garage, "type": homeType,
  features, "image": mainImage, gallery, drawings, elevations, structuralOptions, designPackages, seo`;
const incentiveFields = `"id": _id, title, description, disclaimer, startDate, expirationDate, image, active, "communities": communities[]->slug.current`;

export const communitiesQuery = /* groq */ `*[_type == "community" && defined(slug.current)] | order(name asc) {${communityFields}}`;
export const plansQuery = /* groq */ `*[_type == "floorPlan" && defined(slug.current)] | order(name asc) {${planFields}}`;
export const incentivesQuery = /* groq */ `*[_type == "incentive" && active == true] | order(startDate desc) {${incentiveFields}}`;
export const catalogQuery = /* groq */ `{
  "communities": ${communitiesQuery},
  "plans": ${plansQuery},
  "offers": *[_type == "communityFloorPlan"] {
    "homeSlug": floorPlan->slug.current, "communitySlug": community->slug.current, "communityName": community->name,
    "price": basePrice, availability, "incentives": incentives[]->{${incentiveFields}}
  },
  "inventory": *[_type == "quickMoveIn"] {
    "id": inventoryId, "homeSlug": floorPlan->slug.current, "communitySlug": community->slug.current,
    lot, price, status, completionDate, images, upgrades
  },
  "incentives": ${incentivesQuery},
  "homepage": *[_id == "homepage"][0] {
    heroHeadline, supportingText, heroImage, "communities": featuredCommunities[]._ref, "plans": featuredPlans[]._ref,
    "inventory": featuredInventory[]->inventoryId, "promotions": promotions[]->{${incentiveFields}}, sections
  },
  "settings": *[_id == "siteSettings"][0] {companyName, logo, contact, navigation, social, footer, seo}
}`;
