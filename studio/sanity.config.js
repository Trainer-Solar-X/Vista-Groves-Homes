import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './schemas.js';

const singletons = new Set(['homepage','siteSettings']);
const groups = [
  ['Neighborhoods and homes', ['community','floorPlan','communityFloorPlan','quickMoveIn']],
  ['Marketing', ['incentive']],
];
function structure(S) {
  return S.list().title('Vista Grove Homes').items([
    ...groups.map(([title, types]) => S.listItem().title(title).child(
      S.list().title(title).items(types.map(type => S.documentTypeListItem(type))),
    )),
    S.divider(),
    ...[...singletons].map(type => S.listItem().id(type).title(type === 'homepage' ? 'Homepage' : 'Site settings')
      .child(S.document().schemaType(type).documentId(type))),
  ]);
}
export default defineConfig({
  name: 'vista-grove',
  title: 'Vista Grove Homes',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID,
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  plugins: [structureTool({ structure })],
  schema: { types: schemaTypes, templates: items => items.filter(item => !singletons.has(item.schemaType)) },
  document: {
    actions: (actions, context) => singletons.has(context.schemaType) ? actions.filter(item => ['publish','discardChanges','restore'].includes(item.action)) : actions,
  },
});
