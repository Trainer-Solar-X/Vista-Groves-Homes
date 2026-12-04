export const communities = [
  {
    id: 1,
    slug: 'lakeview-preserve',
    name: 'Lakeview Preserve',
    city: 'Winter Garden',
    region: 'West Orlando',
    priceFrom: 429990,
    description: 'Modern Florida living beside peaceful lakes, trails, and resort-style amenities.',
    image: '/images/lakeview.svg',
    amenities: ['Community pool', 'Walking trails', 'Playground', 'Lake overlook'],
  },
  {
    id: 2,
    slug: 'cypress-hammock',
    name: 'Cypress Hammock',
    city: 'Lake Nona',
    region: 'Southeast Orlando',
    priceFrom: 519990,
    description: 'Contemporary homes near dining, medical campuses, parks, and top commuter routes.',
    image: '/images/cypress.svg',
    amenities: ['Fitness lawn', 'Dog park', 'Cabana pool', 'Pocket parks'],
  },
  {
    id: 3,
    slug: 'solara-grove',
    name: 'Solara Grove',
    city: 'Clermont',
    region: 'Lake County',
    priceFrom: 379990,
    description: 'Spacious homes surrounded by rolling landscapes and an easygoing neighborhood feel.',
    image: '/images/solara.svg',
    amenities: ['Clubhouse', 'Sports field', 'Nature paths', 'Splash pad'],
  },
];

export const homes = [
  {
    id: 101,
    slug: 'the-valencia',
    name: 'The Valencia',
    communitySlug: 'lakeview-preserve',
    price: 449990,
    beds: 4,
    baths: 3,
    sqft: 2450,
    garage: 2,
    stories: 2,
    image: '/images/valencia.svg',
    description: 'An open two-story design with a flexible loft, oversized kitchen island, and private primary suite.',
    features: ['Upstairs loft', 'Walk-in pantry', 'Covered lanai', 'First-floor guest room'],
  },
  {
    id: 102,
    slug: 'the-marina',
    name: 'The Marina',
    communitySlug: 'lakeview-preserve',
    price: 479990,
    beds: 4,
    baths: 3.5,
    sqft: 2715,
    garage: 2,
    stories: 2,
    image: '/images/marina.svg',
    description: 'A bright family-focused plan with a private study, upstairs game room, and indoor-outdoor entertaining space.',
    features: ['Private study', 'Game room', 'Drop zone', 'Extended lanai option'],
  },
  {
    id: 103,
    slug: 'the-camden',
    name: 'The Camden',
    communitySlug: 'cypress-hammock',
    price: 539990,
    beds: 3,
    baths: 2.5,
    sqft: 2280,
    garage: 2,
    stories: 2,
    image: '/images/camden.svg',
    description: 'A refined two-story home with a dramatic great room and an effortless flow into the kitchen and lanai.',
    features: ['Tray ceilings', 'Walk-in closets', 'Optional gourmet kitchen'],
  },
  {
    id: 104,
    slug: 'the-everly',
    name: 'The Everly',
    communitySlug: 'cypress-hammock',
    price: 599990,
    beds: 5,
    baths: 4,
    sqft: 3185,
    garage: 3,
    stories: 2,
    image: '/images/everly.svg',
    description: 'A generous five-bedroom plan featuring a three-car garage, dual living areas, and a luxurious owner retreat.',
    features: ['Three-car garage', 'Bonus room', 'Guest suite', 'Spa-style primary bath'],
  },
  {
    id: 105,
    slug: 'the-juniper',
    name: 'The Juniper',
    communitySlug: 'solara-grove',
    price: 389990,
    beds: 3,
    baths: 2,
    sqft: 1925,
    garage: 2,
    stories: 2,
    image: '/images/juniper.svg',
    description: 'A welcoming two-story plan with connected gathering spaces and a quiet primary bedroom at the rear.',
    features: ['Large kitchen island', 'Covered entry', 'Laundry room', 'Optional flex room doors'],
  },
  {
    id: 106,
    slug: 'the-oakmont',
    name: 'The Oakmont',
    communitySlug: 'solara-grove',
    price: 419990,
    beds: 4,
    baths: 2.5,
    sqft: 2360,
    garage: 2,
    stories: 2,
    image: '/images/oakmont.svg',
    description: 'A practical two-story layout with an open main level, upstairs bedrooms, and flexible storage throughout.',
    features: ['Upstairs laundry', 'Flex room', 'Walk-in pantry', 'Covered patio option'],
  },
];

export function getCommunity(slug) {
  return communities.find((community) => community.slug === slug);
}

export function getHome(slug) {
  return homes.find((home) => home.slug === slug);
}

export function getHomesForCommunity(communitySlug) {
  return homes.filter((home) => home.communitySlug === communitySlug);
}

export function formatPrice(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}
