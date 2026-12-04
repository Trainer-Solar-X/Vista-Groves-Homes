import { sampleElevations } from './design.js';

function concept(name, alt, caption, label, fallback) {
  return { url: `/images/concepts/${name}.webp`, alt, caption, label, fallback };
}

export const conceptHero = concept('hero', 'Warmly lit Florida home with a shaded porch at sunset', 'Illustrative rendering', 'Exterior', '/images/hero.svg');

const suppliedFloorCounts = { valencia: 1, marina: 1, camden: 2, everly: 1, juniper: 2, oakmont: 2 };
const facadeStyles = { A: 'Traditional Florida stucco', B: 'Craftsman-inspired', C: 'Florida Mediterranean' };

export function modelIllustrations(home) {
  const slug = home.slug.replace(/^the-/, '');
  const floorCount = suppliedFloorCounts[slug];
  if (!floorCount) return {};

  const elevations = ['A', 'B', 'C'].map((letter, index) => ({
    name: `Elevation ${letter}`,
    price: sampleElevations[index].price,
    image: {
      url: `/images/model-illustrations/${slug}-elevation-${letter.toLowerCase()}.webp`,
      alt: `${home.name}, elevation ${letter} · ${facadeStyles[letter]}`,
      caption: `Illustrative rendering · ${facadeStyles[letter]}`,
      fallback: home.image,
    },
  }));
  const drawings = Array.from({ length: floorCount }, (_, index) => {
    const floor = index + 1;
    return {
      floor,
      image: {
        url: `/images/model-illustrations/${slug}-floor-${floor}.png`,
        trim: '16% 0 0 0',
        alt: `${home.name} floor ${floor} concept drawing`,
      },
    };
  });
  return { image: elevations[0].image, elevations, drawings, hasIllustrativeDrawings: true };
}

export const interiorConcept = concept('kitchen', 'Sunlit kitchen and dining nook with natural oak furniture', 'Illustrative interior concept', 'Interior inspiration');
export const patioConcept = concept('patio', 'Covered lanai with teak chairs and linen cushions', 'Illustrative outdoor living concept', 'Lanai inspiration');
export const landscapeConcept = concept('region', 'Live oaks and sabal palms around a pond', 'Illustrative Central Florida landscape', 'Landscape inspiration');
