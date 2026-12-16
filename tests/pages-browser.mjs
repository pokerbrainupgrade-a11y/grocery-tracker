// GitHub Pages checks: the app must work from a subfolder (/grocery-tracker/), locally and live.
// Serve dist/ so it lives under /grocery-tracker/, then:
// PLAYWRIGHT_MODULE=<path to playwright> PAGES_URL=http://127.0.0.1:8791/grocery-tracker/ PAGES_OUT=<dir> node tests/pages-browser.mjs
// Live: PAGES_URL=https://pokerbrainupgrade-a11y.github.io/grocery-tracker/
import assert from 'node:assert/strict';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {migrate} from '../model.js';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const base=process.env.PAGES_URL||'http://127.0.0.1:8791/grocery-tracker/';
assert.ok(base.endsWith('/grocery-tracker/'),'PAGES_URL must end with /grocery-tracker/');
const basePath=new URL(base).pathname,out=process.env.PAGES_OUT||'local-playwright-results/pages';
const CACHE='grocery-v14-search-checkoff';
const NOT_HOUSEHOLD_MEALS=['fb-20261130-baby-first-food-bowl','fb-20261130-ginger-turmeric-shot','fb-20261130-husky-dog-treats','fb-20261130-onion-celery-garlic-broth','fb-20261130-onion-honey-citrus-syrup','fb-20261130-onion-honey-tea','fb-20261130-watermelon-dog-treats'];
await mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:true,...process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}});
const report={url:base,checks:[],errors:[],outsideRequests:[],screenshots:[]};
const check=(n,text)=>{report.checks.push(`${n}. ${text}`);console.log(`PASS ${n}. ${text}`);};
const watch=page=>{
 page.on('pageerror',e=>report.errors.push('pageerror: '+e.message));
 page.on('console',m=>{if(m.type()==='error')report.errors.push('console: '+m.text());});
 page.on('request',r=>{const u=new URL(r.url());if(u.origin===new URL(base).origin&&!u.pathname.startsWith(basePath))report.outsideRequests.push(u.pathname);});
 page.on('dialog',d=>d.accept());
};
const fresh=async()=>{const context=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'allow',acceptDownloads:true});await context.addInitScript(()=>{window.__csp=[];document.addEventListener('securitypolicyviolation',e=>window.__csp.push(e.violatedDirective+' '+e.blockedURI));});const page=await context.newPage();watch(page);await page.goto(base);await page.evaluate(()=>navigator.serviceWorker.ready);return {context,page};};
const state=page=>page.evaluate(async()=>{const a=await import('./app.js');await a.flushStorage();return a.currentState();});
const cards=page=>page.locator('#recipes .recipe-card');
const walkPages=async page=>{const counts=[await cards(page).count()];while(!(await page.locator('#recipe-next').isDisabled())){await page.locator('#recipe-next').click();counts.push(await cards(page).count());}return counts;};
const openByName=async(page,name)=>{await page.locator('#recipe-search').fill(name);await page.getByRole('button',{name:'View recipe '+name,exact:true}).first().click();await page.locator('#recipe-dialog[open]').waitFor();};
const shot=async(page,name)=>{const path=`${out}/${name}.png`;await page.screenshot({path});report.screenshots.push(path);};
try{
 let {context,page}=await fresh();
 // 1. Loads with no console errors (CSP included) and never requests a path outside /grocery-tracker/.
 await page.waitForLoadState('networkidle');
 assert.equal(await page.title(),'Grocery Tracker');
 const csp=await page.evaluate(()=>window.__csp);assert.deepEqual(csp,[],'CSP violations: '+csp.join(', '));
 assert.deepEqual(report.errors,[]);assert.deepEqual(report.outsideRequests,[]);
 await shot(page,'01-loaded');
 check(1,`Loads at ${base} titled "Grocery Tracker"; 0 console errors, 0 CSP violations, 0 requests outside ${basePath}`);
 // 2. Service worker installs with the new cache and every offline asset.
 const sw=await page.evaluate(async cache=>{const r=await navigator.serviceWorker.ready;const c=await caches.open(cache);return {scope:r.scope,state:r.active&&r.active.state,script:r.active&&r.active.scriptURL,keys:await caches.keys(),cached:(await c.keys()).length};},CACHE);
 const assets=JSON.parse((await (await page.request.get(base+'sw.js')).text()).match(/const ASSETS=(\[[^\]]*\])/)[1].replaceAll("'",'"'));
 assert.equal(sw.scope,base);assert.equal(sw.state,'activated');assert.equal(sw.script,base+'sw.js');assert.deepEqual(sw.keys,[CACHE]);assert.equal(sw.cached,new Set(assets).size);
 check(2,`Service worker activated, scope ${sw.scope}, cache ${CACHE} holds ${sw.cached}/${new Set(assets).size} assets`);
 // 3. Manifest is valid and resolves id, start_url and scope to the subfolder.
 const manifestUrl=await page.evaluate(()=>document.querySelector('link[rel="manifest"]').href);const mres=await page.request.get(manifestUrl);assert.equal(mres.status(),200);
 const manifest=await mres.json();const resolve=p=>new URL(p,manifestUrl).href;
 assert.equal(resolve(manifest.start_url),base);assert.equal(resolve(manifest.scope),base);assert.equal(new URL(manifest.id,resolve(manifest.start_url)).href,base);
 assert.equal(manifest.display,'standalone');assert.ok(manifest.name&&manifest.short_name);
 for(const icon of manifest.icons){const r=await page.request.get(resolve(icon.src));assert.equal(r.status(),200,icon.src);assert.match(r.headers()['content-type'],/^image\/png/);}
 check(3,`Manifest ${manifestUrl} (HTTP 200, ${mres.headers()['content-type']}): id, start_url and scope all resolve to ${base}; ${manifest.icons.length} icons load as PNG`);
 // 4. Meals shows 119 recipes over 10 pages.
 await page.locator('#tab-meals').click();
 assert.match(await page.locator('#recipe-count').textContent(),/^119 of 119 recipes/);assert.match(await page.locator('#recipe-page').textContent(),/Page 1 of 10/);
 const pages=await walkPages(page);assert.deepEqual(pages,[12,12,12,12,12,12,12,12,12,8]);
 check(4,`Meals: 119 of 119 recipes over 10 pages (${pages.join('/')})`);
 // 5. Saved Videos shows 85.
 await page.locator('#recipe-collection').selectOption('Saved Videos');assert.match(await page.locator('#recipe-count').textContent(),/^85 of 119 recipes/);
 const saved=await walkPages(page);assert.equal(saved.reduce((a,b)=>a+b,0),85);
 check(5,`Saved Videos: 85 of 119 recipes (${saved.join('/')})`);
 // 6. Cannoli Espresso Martini shows "2 fl oz — Vodka".
 await page.locator('#recipe-collection').selectOption('all');const martini='Cannoli Espresso Martini';await openByName(page,martini);
 const dialog=page.locator('#recipe-dialog-content');const rows=(await dialog.locator('.recipe-ingredients li').allTextContents()).map(t=>t.trim());
 assert.ok(rows.includes('2 fl oz — Vodka'),'martini rows: '+rows.join(' | '));
 await shot(page,'06-martini');
 check(6,`Cannoli Espresso Martini dialog shows "2 fl oz — Vodka" (${rows.length} ingredient rows)`);
 // 7. Add a recipe to Costco twice: no duplicates.
 const add=dialog.getByRole('button',{name:'Add ingredients for '+martini+' to Costco'});
 const before=(await state(page)).lists.Costco.length;await add.click();const once=(await state(page)).lists.Costco;await add.click();const twice=(await state(page)).lists.Costco;
 assert.ok(once.length>before);assert.equal(twice.length,once.length);assert.equal(new Set(twice.map(i=>i.name.toLowerCase())).size,twice.length);
 assert.deepEqual(twice.map(i=>[i.name,i.amount,i.unit]),once.map(i=>[i.name,i.amount,i.unit]));
 await page.locator('#recipe-dialog-close').click();
 check(7,`Cannoli Espresso Martini → Costco: ${before}→${once.length} rows, second add ${twice.length}, no duplicate names or changed amounts`);
 // 8. 25 generated weeks never schedule the 7 excluded recipes (served planner-engine.js, all collections, all meal types).
 const weeks=await page.evaluate(async banned=>{const {ensurePlanner,generateWeek}=await import('./planner-engine.js');const a=await import('./app.js');const s=structuredClone(a.currentState());const settings=ensurePlanner(s).settings;settings.filters={regular:true,aip:true,family:true};settings.mealType='all';
  const result=[];for(let i=0;i<25;i++){const d=new Date(Date.UTC(2026,10,30+7*i)).toISOString().slice(0,10);const plan=generateWeek(s,{week:d,seed:'pages-'+i});result.push({week:d,meals:plan.meals.length,bad:plan.meals.filter(m=>banned.includes(m.recipeId)).map(m=>m.recipeId)});}return result;},NOT_HOUSEHOLD_MEALS);
 assert.equal(weeks.length,25);assert.ok(weeks.every(w=>w.meals>0),'every week schedules meals');assert.deepEqual(weeks.flatMap(w=>w.bad),[]);
 check(8,`25 generated weeks (${weeks[0].week}…${weeks[24].week}, ${weeks.reduce((a,w)=>a+w.meals,0)} meals) schedule 0 of the 7 excluded recipes`);
 // 9. Family shows 6 cards and 8 photos, each served from the subfolder.
 await page.locator('#tab-family').click();const family=await page.locator('#family-recipes .family-card').count();assert.equal(family,6);
 const photos=await page.locator('#family-recipes .family-photo-frame img').evaluateAll(imgs=>imgs.map(i=>i.src));assert.equal(photos.length,8);
 for(const src of photos){assert.ok(src.startsWith(base+'family-photos/'),src);const r=await page.request.get(src);assert.equal(r.status(),200,src);assert.match(r.headers()['content-type'],/^image\/jpeg/);}
 await shot(page,'09-family');
 check(9,`Family: ${family} cards, ${photos.length} photos, all HTTP 200 image/jpeg under ${base}family-photos/`);
 // 10. Backup export then import validates.
 await page.locator('details.help').evaluate(e=>e.open=true);
 const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#export').click()]);const file=`${out}/backup-export.json`;await download.saveAs(file);
 const exported=JSON.parse(await readFile(file,'utf8'));const validated=migrate(structuredClone(exported));assert.equal(validated.recipes.length,119);
 await page.locator('#import').setInputFiles(file);await page.locator('#status').filter({hasText:'Backup restored on this device.'}).waitFor();
 const restored=await state(page);assert.equal(restored.recipes.length,119);assert.equal(new Set(restored.recipes.map(r=>r.id)).size,119);assert.equal(restored.lists.Costco.length,twice.length);
 check(10,`Backup export passes migrate()/validate() with ${validated.recipes.length} recipes; import shows "Backup restored on this device.", 119 unique recipes, Costco ${restored.lists.Costco.length} rows kept`);
 // 11. Offline reload works from the service-worker cache.
 await page.waitForFunction(()=>navigator.serviceWorker.controller!==null);const online=await state(page);
 await context.setOffline(true);await page.reload();await page.locator('#tab-meals').click();
 assert.match(await page.locator('#recipe-count').textContent(),/^119 of 119 recipes/);assert.deepEqual(await state(page),online);
 await page.locator('#tab-family').click();assert.equal(await page.locator('#family-recipes .family-card').count(),6);
 await shot(page,'11-offline');await context.setOffline(false);
 check(11,'Offline reload (network off): app opens from the service worker, Meals shows 119 of 119, Family 6 cards, saved state identical');
 assert.deepEqual(report.errors,[],'console/page errors during the run');assert.deepEqual(report.outsideRequests,[],'requests outside the subfolder');
 await context.close();
 report.result='PASS';
}catch(e){report.result='FAIL';report.failure=e.stack;process.exitCode=1;console.error('FAIL',e.message);}
finally{await writeFile(`${out}/report.json`,JSON.stringify(report,null,2));console.log(`RESULT ${report.result}: ${report.checks.length}/11 checks; errors ${report.errors.length}; outside requests ${report.outsideRequests.length}; report ${out}/report.json`);await browser.close();}
