import { palmettoKitchenImages, palmettoLanai } from './designImages.js';

const models = [
  ['Palmetto', 3, 2, 1820, 2, 1, 389990, 'A single-level layout with a rear lanai, a central café, and a separate primary suite.', ['Rear lanai', 'Kitchen with island', 'Single-level layout']],
  ['Cypress', 3, 2, 2030, 2, 1, 419990, 'A three-bedroom layout with a covered lanai and connected kitchen, dining, and great room.', ['Covered lanai', 'Kitchen pantry', 'Separate laundry room']],
  ['Sabal', 3, 2.5, 2360, 2, 1, 459990, 'A three-bedroom plan with a den, an interior courtyard, and a lanai off the great room.', ['Den', 'Interior courtyard', 'Lanai with pocket sliders']],
  ['Magnolia', 4, 2.5, 2420, 2, 2, 479990, 'A two-story layout with a first-floor flex room and an upstairs loft.', ['First-floor flex room', 'Upstairs loft', 'Rear lanai']],
  ['Live Oak', 4, 3.5, 3040, 3, 2, 559990, 'A two-story design with a first-floor guest suite, a study, and an upstairs loft.', ['First-floor guest suite', 'Study', 'Upstairs loft']],
  ['Banyan', 4, 3.5, 3360, 3, 2, 609990, 'A two-story design with a dedicated office, a separate study, and an extended lanai.', ['Dedicated office', 'Separate study', 'Extended lanai']],
];

export const planCollection = models.map(([name, beds, baths, sqft, garage, stories, price, description, features]) => {
  const assetName = name.replace(' ', '-');
  const modelKey = assetName.toLowerCase();
  const slug = `the-${modelKey}`;
  const imagePath = part => `/images/plan-collection/${assetName}-${part}.png`;
  const elevations = ['A', 'B', 'C'].map(letter => ({
    name: `Elevation ${letter}`,
    price: 0,
    image: {
      url: `/images/plan-collection/${modelKey}-elevation-${letter.toLowerCase()}.webp`,
      alt: `The ${name}, exterior elevation ${letter}`,
      caption: 'Illustrative exterior rendering',
      // Elevation A artwork has extra paper above single-story models and a printed title below two-story models.
      trim: letter === 'A' && stories === 2 ? '0 0 12% 0' : undefined,
      cardAlignment: letter === 'A' ? (stories === 1 ? 'bottom' : 'top') : undefined,
    },
  }));

  return {
    id: slug, slug, name: `The ${name}`, beds, baths, sqft, garage, stories, price, description, features,
    type: 'Single-family', isPlanConcept: true, image: elevations[0].image, elevations,
    offers: [{ price }],
    ...(name === 'Palmetto' && { kitchenImages: palmettoKitchenImages, structuralOptions: [palmettoLanai] }),
    drawings: (stories === 1 ? ['Floor-Plan'] : ['First-Floor', 'Second-Floor']).map((part, index) => ({
      floor: index + 1,
      image: {
        url: imagePath(part),
        trim: '9% 0 0 0',
        alt: `The ${name} ${stories === 1 ? 'floor plan' : index === 0 ? 'first-floor plan' : 'second-floor plan'}`,
      },
    })),
  };
});
