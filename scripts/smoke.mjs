import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const browser = await chromium.launch({ channel: process.env.VISTA_QA_BROWSER, headless: true });
const base = process.env.VISTA_QA_URL || 'http://127.0.0.1:4173';
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
page.setDefaultTimeout(8000);
function track(page) {
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', entry => { if (entry.type() === 'error' || entry.type() === 'warning') errors.push(entry.text()); });
  page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
}
track(page);
async function settled(check) {
  for (let i = 0; i < 60; i++) {
    try { await check(); return; }
    catch (error) { if (i === 59) throw error; }
    await new Promise(resolve => setTimeout(resolve, 45));
  }
}
const pages = {
  '/':'A Better Place to Call Home.', '/communities':'New home communities', '/homes':'Explore our floor plans',
  '/favorites':'Favorite homes', '/schedule-tour':'Schedule a tour', '/quick-move-in':'Quick move-in homes', '/design':'Design your home',
  '/compare':'Compare homes', '/about':'About Vista Grove Homes', '/financing':'Financing your new home',
  '/home-buying-process':'The home buying process', '/contact':'Contact us', '/privacy':'Privacy policy',
  '/no-such-page':'Page not found', '/homes/invalid':'Page not found', '/communities/invalid':'Page not found',
  '/communities/lakeview-preserve':'Lakeview Preserve', '/communities/cypress-hammock':'Cypress Hammock', '/communities/solara-grove':'Solara Grove',
  '/homes/the-valencia':'The Valencia', '/homes/the-marina':'The Marina', '/homes/the-camden':'The Camden',
  '/homes/the-everly':'The Everly', '/homes/the-juniper':'The Juniper', '/homes/the-oakmont':'The Oakmont',
  '/communities/canopyglade-grove':'Canopyglade Grove',
  '/homes/the-palmetto':'The Palmetto', '/homes/the-cypress':'The Cypress', '/homes/the-sabal':'The Sabal',
  '/homes/the-magnolia':'The Magnolia', '/homes/the-live-oak':'The Live Oak', '/homes/the-banyan':'The Banyan',
};
try {
  for (const [path, name] of Object.entries(pages)) {
    const response = await page.goto(base + path);
    assert.equal(response.status(), 200, path);
    await page.getByRole('heading', { level: 1, name, exact: true }).waitFor();
    const images = await page.locator('img').evaluateAll(async images => {
      await Promise.all(images.map(async image => { image.loading = 'eager'; await image.decode().catch(() => {}); }));
      return images.filter(image => !image.naturalWidth).map(image => image.src);
    });
    assert.deepEqual(images, [], path);
    assert.equal(await page.locator('meta[name="description"]').count(), 1, path);
    assert.equal(await page.locator('meta[property="og:title"]').count(), 1, path);
  }
  await page.goto(base);
  await page.getByRole('button', { name:'Find a Home', exact: true }).click();
  await settled(async () => assert.equal(await page.getByRole('link',{name:'Quick Move-In Homes',exact:true}).first().isVisible(),true));
  const search = page.getByRole('form', { name:'Find your new home' });
  await search.getByLabel('Location').selectOption('Clermont');
  await search.getByLabel('Max. price').fill('410000');
  await search.getByLabel('Home type').selectOption('Single-family');
  await search.getByLabel('Bedrooms').selectOption('3');
  await search.getByRole('button',{name:'Search Homes'}).click();
  await page.waitForURL('**/homes?*');
  await page.getByRole('heading', { level: 1, name: 'Explore our floor plans' }).waitFor();
  assert.equal(new URL(page.url()).searchParams.get('city'), 'Clermont');
  await settled(async () => assert.equal(await page.locator('.property-card h3').allTextContents().then(String), 'The Juniper'));
  const community = page.getByRole('combobox',{name:'Community',exact:true});
  await settled(async () => assert.equal(await community.inputValue(),'solara-grove'));
  await page.getByRole('button',{name:'Clear Filters'}).click();
  await settled(() => assert.equal(new URL(page.url()).search, '?community=solara-grove'));
  await settled(async () => assert.equal(await page.locator('.property-card h3').allTextContents().then(String), 'The Juniper,The Oakmont'));
  await community.selectOption('cypress-hammock');
  await page.getByLabel('Minimum garage spaces').selectOption('3');
  await page.getByLabel('Minimum bathrooms').selectOption('4');
  await page.getByLabel('Stories').selectOption('2');
  await page.getByLabel('Minimum square footage').fill('3100');
  await settled(async () => assert.equal(await page.locator('.property-card h3').allTextContents().then(String), 'The Everly'));
  await page.getByRole('button',{name:'Clear Filters'}).click();
  await settled(() => assert.equal(new URL(page.url()).search, '?community=cypress-hammock'));
  await page.getByLabel('Sort by').selectOption('price');
  await settled(async () => assert.equal(await page.locator('.property-card h3').first().innerText(),'The Camden'));
  await page.getByLabel('Sort by').selectOption('priceDesc');
  await settled(async () => assert.equal(await page.locator('.property-card h3').first().innerText(),'The Everly'));
  await page.getByRole('button',{name:'Compare The Camden',exact:true}).click();
  await community.selectOption('lakeview-preserve');
  await page.getByRole('button',{name:'Save The Valencia'}).click();
  for (const model of ['The Valencia','The Marina']) {
    await page.getByRole('button',{name:`Compare ${model}`,exact:true}).click();
  }
  await community.selectOption('cypress-hammock');
  await settled(async () => assert.equal(await page.getByRole('button',{name:'Compare The Everly',exact:true}).isDisabled(),true));
  await page.reload();
  await page.getByRole('link',{name:'Favorites, 1 saved homes'}).click();
  await page.getByRole('heading',{level:1,name:'Favorite homes'}).waitFor();
  await settled(async () => assert.equal(await page.locator('.property-card h3').allTextContents().then(String),'The Valencia'));
  await page.getByRole('link',{name:'Compare Homes (3/3)'}).click();
  await page.locator('.compare-table').waitFor();
  await settled(async () => assert.equal(await page.locator('.compare-table thead th').count(),4));
  await page.reload();
  await page.locator('.compare-table').waitFor();
  await settled(async () => assert.equal(await page.locator('.compare-table thead th').count(),4));
  await page.getByRole('button',{name:'Remove The Marina from comparison'}).click();
  await settled(async () => assert.equal(await page.locator('.compare-table thead th').count(),3));
  await page.goto(base+'/communities');
  await page.getByLabel('Community status').selectOption('Limited availability');
  await page.getByLabel('Amenity').selectOption('Dog park');
  await settled(async () => assert.equal(await page.locator('.property-card h3').allTextContents().then(String),'Cypress Hammock'));
  await page.getByLabel('Maximum price').fill('300000');
  await page.getByRole('heading',{name:'No matches found'}).waitFor();
  await page.goto(base+'/quick-move-in?community=canopyglade-grove');
  await page.getByText('3 homes',{exact:true}).waitFor();
  const communityLinks = page.locator('article').getByRole('link',{name:'Canopyglade Grove',exact:true});
  assert.equal(await communityLinks.count(),3);
  await communityLinks.first().click();
  await page.getByRole('heading',{name:'New Plan Collection'}).waitFor();
  assert.equal(await page.locator('#floor-plans .property-card').count(),6);
  assert.equal(await page.locator('#available-homes .property-card').count(),3);
  await page.goto(base);
  assert.equal(await page.getByRole('heading',{name:'New Plan Collection'}).count(),0);
  await page.goto(base+'/design?model=the-valencia');
  await page.getByLabel('Exterior elevation').selectOption('1');
  await page.getByRole('combobox',{name:'Extended lanai',exact:true}).selectOption('1');
  await page.getByRole('combobox',{name:'Additional bedroom',exact:true}).selectOption('1');
  await settled(async () => assert.equal(await page.locator('.design-price').innerText(), 'Estimated purchase price\n$481,790'));
  await page.getByLabel('Home model').selectOption('the-juniper');
  await settled(async () => assert.equal(await page.getByRole('combobox',{name:'Additional bedroom',exact:true}).count(), 0));
  await page.goto(base+'/financing');
  await page.getByLabel('Purchase price ($)',{exact:true}).fill('120000');
  await page.getByLabel('Down payment (%)',{exact:true}).fill('0');
  await page.getByLabel('Annual interest rate (%)',{exact:true}).fill('0');
  await page.getByLabel('Loan term (years)',{exact:true}).fill('10');
  await page.getByLabel('Annual property taxes ($)',{exact:true}).fill('1200');
  await page.getByLabel('Annual homeowners insurance ($)',{exact:true}).fill('600');
  await page.getByLabel('Monthly HOA fees ($)',{exact:true}).fill('50');
  await page.getByLabel('Monthly mortgage insurance ($)',{exact:true}).fill('20');
  await settled(async () => assert.equal(await page.locator('h3[aria-live]').innerText(),'$1,220.00'));
  await page.getByRole('button',{name:'Dollars',exact:true}).click();
  await page.getByLabel('Down payment ($)',{exact:true}).fill('12000');
  await settled(async () => assert.equal(await page.locator('h3[aria-live]').innerText(),'$1,120.00'));
  await page.goto(base+'/homes/the-valencia');
  await page.getByRole('button',{name:'First floor',exact:true}).waitFor();
  assert.equal(await page.getByRole('button',{name:'Second floor',exact:true}).count(),0);
  for (const model of ['valencia','marina','camden','everly','juniper','oakmont']) {
    await page.goto(`${base}/homes/the-${model}`);
    for (const letter of ['A','B','C']) {
      await page.getByRole('button',{name:`Elevation ${letter}`,exact:true}).click();
      const image = page.locator('.gallery-figure img');
      await image.evaluate(element => element.decode());
      assert.equal(await image.getAttribute('src'), `/images/model-illustrations/${model}-elevation-${letter.toLowerCase()}.webp`);
    }
    const levels = ['camden','juniper','oakmont'].includes(model) ? [1,2] : [1];
    for (const level of levels) {
      await page.getByRole('button',{name:level === 1 ? 'First floor' : 'Second floor',exact:true}).click();
      const drawing = page.getByRole('region',{name:'Floor plan drawing'}).getByRole('img');
      await drawing.evaluate(element => element.decode());
      const path = `/images/model-illustrations/${model}-floor-${level}.png`;
      assert.equal(await drawing.getAttribute('src'), path);
      assert.equal(await page.getByRole('button',{name:'Open Full-Size Floor Plan'}).count(), 1);
    }
  }
  for (const model of ['Palmetto','Cypress','Sabal','Magnolia','Live Oak','Banyan']) {
    const filename = model.replace(' ', '-');
    await page.goto(`${base}/homes/the-${filename.toLowerCase()}`);
    for (const letter of ['A','B','C']) {
      await page.getByRole('button',{name:`Elevation ${letter}`,exact:true}).click();
      const image = page.locator('.gallery-figure img');
      await image.evaluate(element => element.decode());
      assert.equal(await image.getAttribute('src'), `/images/plan-collection/${filename.toLowerCase()}-elevation-${letter.toLowerCase()}.webp`);
    }
    const levels = ['Magnolia','Live Oak','Banyan'].includes(model)
      ? ['First-Floor', 'Second-Floor'] : ['Floor-Plan'];
    const drawing = page.getByRole('region',{name:'Floor plan drawing'}).getByRole('img');
    for (const [index, level] of levels.entries()) {
      await page.getByRole('button',{name:index === 0 ? 'First floor' : 'Second floor',exact:true}).click();
      await drawing.evaluate(element => element.decode());
      const path = `/images/plan-collection/${filename}-${level}.png`;
      assert.equal(await drawing.getAttribute('src'), path);
      assert.equal(await page.getByRole('button',{name:'Open Full-Size Floor Plan'}).count(), 1);
      await page.getByRole('button',{name:'Zoom in',exact:true}).click();
      assert.equal(await page.getByRole('button',{name:'Reset zoom',exact:true}).innerText(),'125%');
      await page.getByRole('button',{name:'Reset zoom',exact:true}).click();
      assert.equal(await page.getByRole('button',{name:'Reset zoom',exact:true}).innerText(),'100%');
    }
  }
  await page.goto(base+'/schedule-tour?community=lakeview-preserve');
  await settled(async () => assert.equal(await page.getByRole('combobox',{name:'Community',exact:true}).inputValue(),'lakeview-preserve'));
  await page.getByLabel('Full name').fill('Demo Visitor');
  await page.getByLabel('Email',{exact:true}).fill('demo@example.com');
  await page.getByLabel('Preferred date').fill('2099-01-02');
  await page.getByRole('button',{name:'Preview Tour Request'}).click();
  await page.getByRole('heading',{name:'Demo complete'}).waitFor();
  const mobile = await browser.newPage({ viewport:{ width:390,height:844 }, isMobile:true, hasTouch:true });
  track(mobile);
  await mobile.goto(base);
  await mobile.getByRole('heading',{level:1}).waitFor();
  await settled(async () => assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth),390));
  await mobile.getByRole('button',{name:'Open navigation'}).click();
  await mobile.getByRole('navigation',{name:'Mobile navigation'}).getByRole('link',{name:'Quick Move-In Homes'}).click();
  await mobile.getByRole('heading',{level:1,name:'Quick move-in homes'}).waitFor();
  await mobile.getByRole('navigation',{name:'Mobile navigation'}).waitFor({state:'hidden'});
  assert.deepEqual(errors, []);
  console.log(`Passed ${Object.keys(pages).length} route and metadata checks, all route images, desktop/mobile navigation, filters, persistence, mortgage, configurator, floor viewer and tour demo. No browser errors or warnings.`);
} finally { await browser.close(); }
