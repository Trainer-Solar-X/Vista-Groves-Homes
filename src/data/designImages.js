export function designImage(filename, alt) {
  return { url: `/images/design-options/${filename}`, alt };
}

export const palmettoKitchenImages = [
  designImage('palmetto-kitchen-signature.webp', 'Signature Kitchen interior concept'),
  designImage('palmetto-kitchen-gourmet.webp', 'Gourmet Kitchen interior concept'),
];

export const palmettoLanai = {
  name: 'Extended lanai',
  price: 12500,
  description: 'Concept for a deeper rear lanai. Extension depth is pending confirmation.',
  floor: 1,
  image: {
    ...designImage('palmetto-floor-1-extended-lanai.png', 'The Palmetto first-floor concept with the extended rear lanai'),
    trim: '8% 0 0 0',
  },
};
