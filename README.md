# Vista Grove Homes

Vista Grove Homes is a fictional Central Florida home builder. The site demonstrates property discovery, tour requests, and home personalization with the three starter neighborhoods, six starter models, and original SVG artwork, plus supplied illustrations and six additional concept plans.

## Portfolio walkthrough

Vista Grove models the path from neighborhood discovery to selecting a homesite and configuring a home. The local catalog makes the full experience runnable without credentials.

| Start here | What to try |
| --- | --- |
| `/communities/canopyglade-grove#site-plan` | Filter homesites by availability and select Lot 17 to reach its quick move-in listing. |
| `/homes?community=canopyglade-grove` | Filter and sort designs. Save a favorite or add plans from different communities to the comparison table. |
| `/design?model=the-palmetto` | Choose Extended lanai and watch the drawing and price update together. |
| `/financing` | Switch the down payment between percent and dollars and inspect the monthly cost breakdown. |

The app keeps filters in shareable URLs and stores favorites and comparisons locally. Interactive route code is loaded when needed. The catalog can read public Sanity content when configured, and demonstration inquiries are never transmitted.

## Run the website

Use Node.js 22.20 or later.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The app starts in local demonstration mode with no environment file. Favorites and comparisons are stored in the current browser. Inquiry forms clear their entries after demo submission and make no network requests. The inventory, incentives, prices, and financing estimates are fictional. Plan drawings and site plans appear when corresponding assets are available.

## Project layout

- `src/pages/` holds routed screens. The starter routes remain in use, including `/homes/:homeSlug`, `/communities/:communitySlug`, and `/schedule-tour`.
- `src/components/` contains the navigation, cards, images, filters, forms, gallery, plan viewer, and mortgage calculator.
- `src/data/` contains the demo catalog, GROQ projections, normalization, filtering, pricing, and image URL code.
- `src/context/FavoritesContext.jsx` preserves the original favorites key and adds comparisons with a three-model limit.
- `src/styles.scss` layers Vista Grove’s styling over Bootstrap 5.
- `studio/` contains the separate Sanity Studio and editorial schemas.
- `public/images/` holds the original placeholders and the supplied renderings under `concepts/`. Community detail pages have interactive concept site plans with lot status filters and links to sample inventory.

## Connect Sanity

Create or select a Sanity project and a public dataset for published marketing content. Copy the two environment templates.

```sh
cp .env.example .env
cp studio/.env.example studio/.env
npm --prefix studio ci
npm --prefix studio run dev
```

| File | Variable | Value |
| --- | --- | --- |
| Website | `VITE_SANITY_PROJECT_ID` | Project ID. Leave blank for local demonstration mode. |
| Website | `VITE_SANITY_DATASET` | Dataset name, normally `production`. |
| Website | `VITE_SANITY_API_VERSION` | Optional pinned API version. Defaults to `2026-01-01`. |
| Studio | `SANITY_STUDIO_PROJECT_ID` | The same project ID. |
| Studio | `SANITY_STUDIO_DATASET` | The same dataset name. |

Add each website origin to the [Sanity CORS configuration](https://www.sanity.io/docs/content-lake/cors) without credentials. Studio users sign in with their Sanity accounts. Add any separate self-hosted Studio origin with credentials enabled. See the [Studio installation guide](https://www.sanity.io/docs/studio/installation).

The website reads only published public content and does not require an API token. Website environment variables are visible in the browser bundle. Keep all secrets and inquiry submissions out of the public dataset. A future lead service needs its own secured endpoint and storage.

### Move starter content into Sanity

1. In Studio, create and publish one Community document for each entry in `src/data/builderData.js`. Copy names, slugs, cities, regions, prices, descriptions, and amenities. Add the state, status, and applicable home types from `src/data/localCatalog.js`. Enter coordinates and nearby places only when verified.
2. Create and publish one Floor Plan document for each model. Copy its slug, description, specifications, and features. Keeping the starter slugs preserves bookmarked URLs and existing saved IDs.
3. Create a Community Floor Plan document for each community and model pairing. Set its price from `home.price` and select its availability. Each published model needs at least one valid pairing before it appears on the site.
4. Upload authorized imagery through each document’s image field and add alternative text. The app keeps the corresponding local illustrations available for matching slugs with empty main images. For a CMS asset, use a raster export of any local placeholder if the image field rejects SVG. Add real floor drawings in the Floor Plan document and set a floor number on each entry.
5. Publish optional Quick Move-In Home and Incentive documents. Assign their community and model references, and mark currently applicable incentives active. Set featured entries and section copy in the Homepage singleton, and contact details and default SEO in Site Settings.
6. Set the website environment variables, restart Vite, and open sample listing and detail URLs. If the dataset is unavailable or has no usable community and model pair, the site loads the complete demonstration catalog.

## Deploy

Build with `npm ci && npm run build` and publish `dist/` with an SPA fallback to `index.html` for application routes. For example, use a Netlify wildcard rewrite with status 200 or a matching Vercel SPA rewrite. Configure frontend environment variables at build time. Deploy Studio separately using `npm --prefix studio run deploy` or build it with `npm --prefix studio run build` and host its output with its own SPA fallback and Sanity CORS entry.

The client renders route-specific titles, descriptions, Open Graph metadata, and breadcrumbs after JavaScript loads. Some crawlers and social preview services only read the initial HTML, and a basic SPA fallback serves the 404 screen with HTTP 200. For prerendering or a Next.js migration, reuse the catalog loader, projections, and route metadata inputs to generate static route HTML, absolute social image URLs, a sitemap, and real 404 responses.

## Browser checks

With Sanity variables blank, run the production preview on port 4173. In another terminal, run `npx playwright install chromium` and `npm run test:smoke`. Set `VISTA_QA_BROWSER=chrome` to use an installed Google Chrome. Set `VISTA_QA_URL` when the preview uses a different origin.

The checks cover direct routes, metadata, images, URL filters, favorites and comparisons after refresh, pricing calculations, form completion, and responsive navigation.

## Concept plan collection

The local catalog includes The Palmetto, The Cypress, The Sabal, The Magnolia, The Live Oak, and The Banyan. Their approximate specifications come from the supplied concept materials. The current images are in `public/images/plan-collection/`. Each model has three individual elevation images and a separate drawing for each floor. Prices are demonstration values, and the concept plans belong to the fictional Canopyglade Grove community in Orlando. Three appear as quick move-in examples with demo addresses.
