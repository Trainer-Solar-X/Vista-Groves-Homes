import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import { catalogQuery } from './queries.js';
import { normalizeCatalog } from './normalizeCatalog.js';
import { demoCatalog } from './localCatalog.js';

const env = import.meta.env || {};
let client;
if (env.VITE_SANITY_PROJECT_ID) {
  try {
    client = createClient({
      projectId: env.VITE_SANITY_PROJECT_ID,
      dataset: env.VITE_SANITY_DATASET || 'production',
      apiVersion: env.VITE_SANITY_API_VERSION || '2026-01-01',
      perspective: 'published',
      useCdn: true,
      timeout: 6000,
      maxRetries: 0,
    });
  } catch {
    console.warn('Sanity configuration is invalid. Showing the demonstration catalog.');
  }
}
const imageBuilder = client ? createImageUrlBuilder(client) : null;

export function imageUrl(source, width) {
  if (typeof source === 'string') return source;
  if (source?.url) return source.url;
  if (!source?.asset || !imageBuilder) return undefined;
  try {
    return imageBuilder.image(source).width(width).fit('max').auto('format').url();
  } catch { return undefined; }
}

export async function loadCatalog() {
  if (!client) return demoCatalog;
  try {
    return normalizeCatalog(await client.fetch(catalogQuery));
  } catch {
    console.warn('Sanity content is unavailable. Showing the demonstration catalog.');
    return demoCatalog;
  }
}
