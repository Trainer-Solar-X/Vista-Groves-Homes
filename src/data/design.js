import { designImage } from './designImages.js';

const option = (name, price, colors) => ({ name, price, colors });
const finish = (name, price, filename) => ({ name, price, image: designImage(`finish-${filename}.webp`, `${name} finish sample`) });
export const sampleElevations = [option('Classic Florida', 0), option('Coastal', 4500), option('Modern Farmhouse', 6800)];
const packages = [
  { key: 'palette', label: 'Exterior color palette', options: [option('Sandstone', 0, ['#dfd3bd','#a79b84','#4c5349']), option('Coastal Sage', 750, ['#b5c6b5','#f4eee0','#375749']), option('Seaside Slate', 950, ['#778c9b','#eaedf0','#343c41'])] },
  { key: 'kitchen', label: 'Kitchen package', options: [option('Signature Kitchen', 0), option('Gourmet Kitchen', 8900)] },
  { key: 'cabinet', label: 'Cabinet finish', options: [finish('Soft White', 0, 'cabinet-soft-white'), finish('Natural Oak', 2600, 'cabinet-natural-oak')] },
  { key: 'counter', label: 'Countertop finish', options: [finish('Granite', 0, 'countertop-granite'), finish('Quartz', 3100, 'countertop-quartz')] },
  { key: 'floors', label: 'Flooring package', options: [finish('Ceramic Tile', 0, 'flooring-ceramic-tile'), finish('Luxury Vinyl Plank', 4250, 'flooring-luxury-vinyl-plank')] },
];

export function designGroups(home) {
  const structural = (home.structuralOptions || []).map((item, index) => ({
    key: item._key || `structural-${index}`, label: item.name, options: [option('Standard layout', 0), item],
  }));
  const cmsPackages = (home.designPackages || []).map((item, index) => ({
    key: item._key || `package-${index}`, label: item.name, options: [option('Standard package', 0), item],
  }));
  const finishPackages = packages.map(group => {
    if (group.key !== 'kitchen' || !home.kitchenImages) return group;
    return { ...group, options: group.options.map((item, index) => ({ ...item, image: home.kitchenImages[index] })) };
  });
  return [{ key: 'elevation', label: 'Exterior elevation', options: home.elevations?.length ? home.elevations : sampleElevations }, ...finishPackages, ...structural, ...cmsPackages];
}

export function priceDesign(base, groups, selections) {
  const options = groups.map(group => group.options[selections[group.key] ?? 0] ?? group.options[0]);
  return { options, total: options.reduce((sum, item) => sum + (item.price || 0), base) };
}
