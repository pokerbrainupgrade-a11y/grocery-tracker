// Browser checks for the Saved Videos (V8) collection. Serve dist/ first, then:
// PLAYWRIGHT_MODULE=<path to playwright> PLANNER_URL=http://127.0.0.1:8787 node tests/saved-videos-browser.mjs
import assert from 'node:assert/strict';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {migrate} from '../model.js';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const base=process.env.PLANNER_URL||'http://127.0.0.1:8787',out='local-playwright-results/saved-videos';
await mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:true,...process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}});
const report={checks:[],screenshots:[],errors:[]};
const fresh=async(width=390)=>{const context=await browser.newContext({viewport:{width,height:844},serviceWorkers:'allow',acceptDownloads:true});const page=await context.newPage();page.on('pageerror',e=>report.errors.push(e.message));page.on('dialog',d=>d.accept());await page.goto(base);await page.evaluate(()=>navigator.serviceWorker.ready);return {context,page};};
const state=page=>page.evaluate(async()=>{const a=await import('./app.js');await a.flushStorage();return a.currentState();});
const cards=page=>page.locator('#recipes .recipe-card');
const shot=async(page,name)=>{const path=`${out}/${name}.png`;await page.screenshot({path,fullPage:false});report.screenshots.push(path);};
const walkPages=async page=>{const counts=[await cards(page).count()];while(!(await page.locator('#recipe-next').isDisabled())){await page.locator('#recipe-next').click();counts.push(await cards(page).count());}return counts;};
const openByName=async(page,name)=>{await page.locator('#recipe-search').fill(name);await page.getByRole('button',{name:'View recipe '+name,exact:true}).first().click();await page.locator('#recipe-dialog[open]').waitFor();};
try{
 // 1. Fresh device: 116 recipes over 10 pages; Saved Videos shows 84.
 let {context,page}=await fresh();await page.locator('#tab-meals').click();
 assert.match(await page.locator('#recipe-count').textContent(),/^116 of 116 recipes/);assert.match(await page.locator('#recipe-page').textContent(),/Page 1 of 10/);
 const pages=await walkPages(page);assert.deepEqual(pages,[12,12,12,12,12,12,12,12,12,8]);
 await page.locator('#recipe-collection').selectOption('Saved Videos');assert.match(await page.locator('#recipe-count').textContent(),/^84 of 116 recipes/);
 const saved=await walkPages(page);assert.equal(saved.reduce((a,b)=>a+b,0),84);
 for(const [collection,n]of [['Healthy Meals',10],['AIP Meals',10]]){await page.locator('#recipe-collection').selectOption(collection);assert.match(await page.locator('#recipe-count').textContent(),new RegExp('^'+n+' of 116 recipes'));}
 await page.locator('#tab-family').click();const family=await page.locator('#family-recipes .family-card').count();assert.equal(family,6);
 report.checks.push(`Fresh device: 116 of 116 recipes, pages ${pages.join('/')}; Saved Videos 84 (${saved.join('/')}); Healthy 10; AIP 10; Family ${family} cards`);
 // 2. Basque cheesecake: full ingredients and steps; 8 servings; Add to Costco twice -> no duplicates.
 await page.locator('#tab-meals').click();await page.locator('#recipe-collection').selectOption('all');
 const basqueName='Crustless Basque Burnt Cheesecake (Joshua Weissman)',basque=(await state(page)).recipes.find(r=>r.name===basqueName);
 await openByName(page,basqueName);const dialog=page.locator('#recipe-dialog-content');
 const text=await dialog.textContent();for(const line of basque.originalIngredients.split('\n'))assert.ok(text.includes(line),line);for(const line of basque.notes.split('\n'))assert.ok(text.includes(line),line);
 await dialog.locator('input[type="number"]').fill('8');await dialog.locator('input[type="number"]').dispatchEvent('input');
 const before=(await state(page)).lists.Costco.length;await dialog.getByRole('button',{name:'Add ingredients for '+basqueName+' to Costco'}).click();const once=(await state(page)).lists.Costco;
 await dialog.getByRole('button',{name:'Add ingredients for '+basqueName+' to Costco'}).click();const twice=(await state(page)).lists.Costco;
 assert.equal(twice.length,once.length);assert.equal(new Set(twice.map(i=>i.name.toLowerCase())).size,twice.length);assert.deepEqual(twice.map(i=>[i.name,i.amount,i.unit]),once.map(i=>[i.name,i.amount,i.unit]));
 await shot(page,'basque-dialog-390');await page.locator('#recipe-dialog-close').click();
 report.checks.push(`Basque cheesecake: all ${basque.originalIngredients.split('\n').length} original ingredient lines and ${basque.notes.split('\n').length} note/step lines shown; 8 servings; Costco ${before}→${once.length} rows after first add, ${twice.length} after second, no duplicate names`);
 // 3. Unstated amounts: shown as "amount not specified"; adding works.
 const pattiesName='Cheesy Chicken Patties (No Leftovers)';await openByName(page,pattiesName);
 const rows=await dialog.locator('.recipe-ingredients li').allTextContents();assert.equal(rows.length,10);assert.ok(rows.every(r=>r.startsWith('amount not specified — ')));
 const pb=(await state(page)).lists.Sprouts.length;await dialog.getByRole('button',{name:'Add ingredients for '+pattiesName+' to Sprouts'}).click();const sp=(await state(page)).lists.Sprouts;
 await dialog.getByRole('button',{name:'Add ingredients for '+pattiesName+' to Sprouts'}).click();const sp2=(await state(page)).lists.Sprouts;assert.equal(sp2.length,sp.length);assert.ok(sp.length>pb);
 await shot(page,'patties-dialog-390');await page.locator('#recipe-dialog-close').click();
 report.checks.push(`Cheesy Chicken Patties: ${rows.length}/10 rows read "amount not specified"; Add to Sprouts ${pb}→${sp.length} rows, second add ${sp2.length} (no duplicates); status "${await page.locator('#status').textContent()}"`);
 // 5. Export a backup and import it: validates with 116 recipes.
 await page.locator('details.help').evaluate(e=>e.open=true);
 const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#export').click()]);const file=`${out}/backup-export.json`;await download.saveAs(file);
 const exported=JSON.parse(await readFile(file,'utf8'));const validated=migrate(structuredClone(exported));assert.equal(validated.recipes.length,116);
 await page.locator('#import').setInputFiles(file);await page.locator('#status').filter({hasText:'Backup restored on this device.'}).waitFor();const restored=await state(page);assert.equal(restored.recipes.length,116);assert.equal(new Set(restored.recipes.map(r=>r.id)).size,116);
 report.checks.push(`Backup export (${file}) passes migrate()/validate() with ${validated.recipes.length} recipes; importing it shows "Backup restored on this device." and keeps 116 unique recipes`);
 await context.close();
 // 4. Existing-device upgrade: snapshot with only the original 32 recipes + one edit -> reload -> 116, edit kept, no duplicates.
 ({context,page}=await fresh());const current=await state(page);const old=structuredClone(current);old.recipes=old.recipes.filter(r=>!r.id.startsWith('fb-'));assert.equal(old.recipes.length,32);
 const chili=old.recipes.find(r=>r.id==='starter-20261009-chili');chili.name='Our custom chili';chili.notes='Owner edit: no beans';
 await page.evaluate(async s=>{const {openLocalStore}=await import('./local-storage.js');const db=await openLocalStore();await db.put('snapshot',{state:s,migration:'complete',connected:false});db.close();},old);
 await page.reload();await page.evaluate(()=>navigator.serviceWorker.ready);const upgraded=await state(page);
 assert.equal(upgraded.recipes.length,116);assert.equal(new Set(upgraded.recipes.map(r=>r.id)).size,116);assert.equal(new Set(upgraded.recipes.map(r=>r.name.toLowerCase())).size,116);
 const keptChili=upgraded.recipes.find(r=>r.id==='starter-20261009-chili');assert.equal(keptChili.name,'Our custom chili');assert.equal(keptChili.notes,'Owner edit: no beans');
 await page.reload();assert.equal((await state(page)).recipes.length,116);
 report.checks.push('Existing-device upgrade: IndexedDB snapshot with 32 recipes and a renamed/edited chili → reload shows 116 unique IDs and names, chili edit kept; a second reload stays at 116');
 await context.close();
 // 6. Widths 375 and 430 (plus 1440 desktop): no horizontal overflow, Saved Videos grid and dialog render.
 const widths=[];for(const width of [375,430,1440]){({context,page}=await fresh(width));await page.locator('#tab-meals').click();await page.locator('#recipe-collection').selectOption('Saved Videos');
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);assert.ok(overflow<=0,`overflow ${overflow}px at ${width}`);
  await page.locator('#recipes').scrollIntoViewIfNeeded();await shot(page,`saved-videos-grid-${width}`);
  await openByName(page,'Crustless Basque Burnt Cheesecake (Joshua Weissman)');const dw=await page.evaluate(()=>{const d=document.getElementById('recipe-dialog');return {scroll:d.scrollWidth,client:d.clientWidth};});assert.ok(dw.scroll<=dw.client,`dialog overflow at ${width}`);await shot(page,`basque-dialog-${width}`);
  widths.push(`${width}px overflow ${overflow}px, dialog ${dw.scroll}/${dw.client}`);await context.close();}
 report.checks.push('Widths: '+widths.join('; '));
 assert.deepEqual(report.errors,[]);report.result='PASS';
}catch(e){report.result='FAIL';report.failure=e.stack;throw e;}
finally{await writeFile(`${out}/report.json`,JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));await browser.close();}
