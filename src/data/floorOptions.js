const bedroomPreviews = {
  'the-valencia': { floor: 1 },
  'the-marina': { floor: 1 },
  'the-everly': { floor: 1, area: [12.2, 72.4, 28, 13.3], label: 'Bay-window flex room' },
  'the-oakmont': { floor: 2, area: [57.3, 63.4, 30.4, 22.3], label: 'Game room' },
};

export function demoFloorOptions(slug) {
  const bedroom = bedroomPreviews[slug];
  return [
    {
      name: 'Extended lanai', price: 12500, floor: 1,
      description: 'Concept highlight around the covered lanai. Final extension dimensions are pending.',
      preview: { area: [33.4, 17, 33.3, 12.5], label: 'Covered lanai and proposed extension' },
    },
    ...(bedroom ? [{
      name: 'Additional bedroom', price: 14800, floor: bedroom.floor,
      description: bedroom.area
        ? `Concept conversion of the ${bedroom.label.toLowerCase()}. Final layout is pending.`
        : 'Bedroom concept shown separately. Placement is pending.',
      preview: { area: bedroom.area, label: bedroom.label },
    }] : []),
  ];
}
