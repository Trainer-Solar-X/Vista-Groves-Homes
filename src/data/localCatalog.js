import { communities, homes } from './builderData.js';
import { landscapeConcept, modelIllustrations } from './conceptImages.js';
import { planCollection } from './planCollection.js';
import { communitySitePlans } from './communitySitePlans.js';
import { demoFloorOptions } from './floorOptions.js';

const canopyglade = {
  id: 4, slug: 'canopyglade-grove', name: 'Canopyglade Grove', city: 'Orlando', state: 'FL',
  region: 'Central Florida', priceFrom: Math.min(...planCollection.map(home => home.price)),
  description: 'A fictional Orlando neighborhood featuring single- and two-story concept homes and sample move-in inventory.',
  status: 'Demo community', types: ['Single-family'],
  amenities: ['Pool and shaded cabanas', 'Oak Loop walking trail', 'Pond overlook', 'Canopy Play Grove playground', 'Picnic lawn', 'Dog park'],
  conceptSitePlan: communitySitePlans['canopyglade-grove'],
  image: landscapeConcept, featured: true,
};
function withEntranceImage(community) {
  const image = {
    url: `/images/communities/${community.slug}-entrance-sign.webp`,
    alt: `${community.name} entrance monument sign`,
    label: 'Community entrance',
    caption: 'Illustrative community entrance',
    fallback: community.image?.url || community.image,
  };
  return { ...community, image, gallery: [image] };
}

const orlandoAddress = street => ({ street, city: 'Orlando', state: 'FL' });

export const demoCatalog = {
  salesOffice: orlandoAddress('1000 Canopyglade Grove Way'),
  communities: [...communities.map((item, index) => ({
    ...item, state: 'FL', status: ['Selling now', 'Limited availability', 'Selling now'][index],
    types: ['Single-family'], featured: true, conceptSitePlan: communitySitePlans[item.slug],
  })), canopyglade].map(withEntranceImage),
  homes: [...homes.map(home => ({
    ...home, type: 'Single-family',
    ...modelIllustrations(home),
    offers: [{ communitySlug: home.communitySlug, communityName: communities.find(item => item.slug === home.communitySlug).name, price: home.price }],
    structuralOptions: demoFloorOptions(home.slug),
  })), ...planCollection.map(home => ({
    ...home, communitySlug: canopyglade.slug,
    offers: [{ communitySlug: canopyglade.slug, communityName: canopyglade.name, price: home.price }],
  }))],
  inventory: [
    { id: 'VG-ORL-017', homeSlug: 'the-palmetto', communitySlug: canopyglade.slug, address: orlandoAddress('1017 Canopyglade Grove Way'), price: 409990, status: 'Move-in ready (sample)', lot: '17' },
    { id: 'VG-ORL-028', homeSlug: 'the-sabal', communitySlug: canopyglade.slug, address: orlandoAddress('1028 Canopyglade Grove Way'), price: 484990, status: 'Under construction', available: 'Estimated in 30–60 days', lot: '28' },
    { id: 'VG-ORL-042', homeSlug: 'the-magnolia', communitySlug: canopyglade.slug, address: orlandoAddress('1042 Canopyglade Grove Way'), price: 514990, status: 'Under construction', available: 'Estimated in 60–90 days', lot: '42' },
    { id: 'VG-LP-017', homeSlug: 'the-valencia', communitySlug: 'lakeview-preserve', price: 464990, status: 'Estimated availability', available: 'Move-in ready (sample)', lot: '17' },
    { id: 'VG-CH-032', homeSlug: 'the-camden', communitySlug: 'cypress-hammock', price: 552990, status: 'Under construction', available: 'Estimated in 60–90 days', lot: '32' },
    { id: 'VG-SG-011', homeSlug: 'the-juniper', communitySlug: 'solara-grove', price: 399990, status: 'Under construction', available: 'Estimated in 30–60 days', lot: '11' },
  ],
  incentives: [{
    id: 'sample-closing-costs', title: 'Explore sample closing-cost assistance.',
    image: { url: '/images/concepts/closing-cost-assistance.webp', alt: 'Hands holding keys with a house-shaped keychain' },
    description: 'See how a fictional builder credit of up to $10,000 toward eligible closing costs could fit into a new-home budget.',
    disclaimer: 'Demonstration only. No credit, financing, or real estate offer is available.',
  }],
  homepage: { communities: [canopyglade.id, 1, 2] },
  settings: null,
};
