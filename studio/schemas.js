import { defineArrayMember, defineField, defineType } from 'sanity';

const required = rule => rule.required();
const positive = rule => rule.required().positive();
const count = rule => rule.required().integer().min(0);
const f = (name, type, options = {}) => defineField({ name, type, ...options });
const text = (name, validation) => f(name, 'string', { validation });
const array = (name, member) => f(name, 'array', { of: [defineArrayMember(member)] });
const list = (name, values) => f(name, 'string', { options: { list: values }, validation: required });
const strings = name => array(name, { type: 'string' });
const ref = type => ({ type: 'reference', to: [{ type }] });
const reference = (name, type) => defineField({ name, ...ref(type), validation: required });
const refs = (name, type) => array(name, ref(type));
const image = { type: 'image', options: { hotspot: true }, fields: [text('alt', required)] };
const photo = name => defineField({ name, ...image });
const object = (name, fields) => ({ name, type: 'object', fields });
const seo = defineField({ ...object('seo', [text('title'), f('description','text'), photo('image')]), title: 'SEO' });
const slug = f('slug','slug',{ options: { source: 'name' }, validation: required });
const gallery = array('gallery', image);
const doc = (name, title, fields, preview) => defineType({ name, title, type: 'document', fields, preview });
const statuses = ['Selling now','Limited availability','Coming soon','Sold out'];
const types = ['Single-family','Townhome','Villa'];
const upgrade = [text('name', required), f('description','text'), f('price','number',{ validation: rule => rule.required().min(0) }), photo('image')];
const link = object('link', [text('label',required), text('url',required)]);

export const schemaTypes = [
  doc('community','Community',[
    text('name',required), slug, text('city',required), text('region'), text('state',required),
    f('priceFrom','number',{ validation: positive }), list('status',statuses), f('description','text',{ validation: required }),
    photo('mainImage'), gallery, strings('amenities'), photo('sitePlan'), f('coordinates','geopoint'), strings('nearby'),
    f('types','array',{ of: [defineArrayMember({ type: 'string' })], options: { list: types } }), f('featured','boolean',{ initialValue: true }), seo,
  ], { select: { title: 'name', subtitle: 'city', media: 'mainImage' } }),
  doc('floorPlan','Floor plan',[
    text('name',required), slug, f('description','text',{ validation: required }), list('homeType',types),
    f('beds','number',{ validation: count }), f('baths','number',{ validation: rule => rule.required().min(0) }),
    f('sqft','number',{ validation: positive }), f('stories','number',{ validation: rule => rule.required().integer().min(1).max(5) }),
    f('garage','number',{ validation: count }), strings('features'), photo('mainImage'), gallery,
    array('drawings',object('drawing',[f('floor','number',{ validation: rule => rule.required().integer().min(1) }),photo('image')])),
    array('elevations',object('elevation',upgrade)),
    array('structuralOptions',object('structuralOption',upgrade)),
    array('designPackages',object('designPackage',upgrade)), seo,
  ], { select: { title: 'name', media: 'mainImage' } }),
  doc('communityFloorPlan','Community floor plan',[
    reference('community','community'), reference('floorPlan','floorPlan'), f('basePrice','number',{ validation: positive }),
    list('availability',['Available','Coming soon','Limited availability','Sold out']), refs('incentives','incentive'),
  ], { select: { title: 'floorPlan.name', subtitle: 'community.name' } }),
  doc('quickMoveIn','Quick move-in home',[
    text('inventoryId',required), reference('floorPlan','floorPlan'), reference('community','community'), text('lot'),
    f('price','number',{ validation: positive }), list('status',['Move-in ready','Under construction','Reserved','Sold']),
    f('completionDate','date'), array('images',image), strings('upgrades'),
  ], { select: { title: 'inventoryId', subtitle: 'floorPlan.name' } }),
  doc('incentive','Incentive',[
    text('title',required), f('description','text',{ validation: required }), f('disclaimer','text',{ validation: required }),
    f('startDate','date'), f('expirationDate','date',{ validation: rule => rule.min(rule.valueOfField('startDate')) }),
    refs('communities','community'), photo('image'), f('active','boolean',{ initialValue: false }),
  ]),
  doc('homepage','Homepage',[
    text('heroHeadline'), f('supportingText','text'), photo('heroImage'), refs('featuredCommunities','community'),
    refs('featuredPlans','floorPlan'), refs('featuredInventory','quickMoveIn'), refs('promotions','incentive'),
    array('sections',object('sectionContent',[
      list('key',['communities','inventory','plans','why','journey']), text('title'), f('text','text'),
    ])),
  ]),
  doc('siteSettings','Site settings',[
    text('companyName',required), photo('logo'), defineField(object('contact',[text('email'),text('phone'),f('description','text')])),
    array('navigation',link), array('social',link), f('footer','text'), seo,
  ]),
];
