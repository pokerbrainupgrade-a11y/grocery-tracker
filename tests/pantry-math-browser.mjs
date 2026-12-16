// Pantry Math walk (docs/2026-12-03_Pantry_Math_Sprint_v1.md, Stage 6): the six scenarios through the real UI.
// Serve dist/ under /grocery-tracker/, then:
// PLAYWRIGHT_MODULE=<path to playwright/index.mjs> PAGES_URL=http://127.0.0.1:8791/grocery-tracker/ node tests/pantry-math-browser.mjs
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {seed} from '../model.js';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const base=process.env.PAGES_URL||'http://127.0.0.1:8791/grocery-tracker/',out=process.env.PAGES_OUT||'local-playwright-results/pantry-math';
await mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:true,...process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}});
const report={url:base,syntheticDataOnly:true,scenarios:[],layout:[],errors:[],screenshots:[]};
const pass=(n,text)=>{report.scenarios.push({scenario:n,result:'PASS',seen:text});console.log('PASS '+n+' — '+text);};
// Test data, tagged test:true in the recipe notes, imported into a fresh browser profile and cleared at the end.
const testRecipe=(id,name,ingredients)=>({id:'test-'+id,name,ingredients,baseServings:2,url:'',notes:'test:true · Pantry Math walk',kind:'Dinner',minutes:10});
function backup(){const s=seed();s.lists={Costco:[],Sprouts:[]};s.recipes.unshift(testRecipe('beef-bowls','Test Beef Bowls','Lean ground beef | 2 | lb'),testRecipe('omelette','Test Omelette','Eggs | 6 | each'),testRecipe('rice-bowl','Test Rice Bowl','Rice | 2 | lb'),testRecipe('salad','Test Salad','Spinach | 2 | cup'),testRecipe('toast','Test Toast','Salted butter | 4 | oz'),testRecipe('tacos','Test Tacos','Ground beef | 1 | lb'),testRecipe('chili','Test Chili','Ground beef | 1 | lb'));return s;}
async function fresh(width=390,height=844){
 const context=await browser.newContext({viewport:{width,height},serviceWorkers:'allow'}),page=await context.newPage();
 page.on('pageerror',e=>report.errors.push('pageerror: '+e.message));page.on('console',m=>{if(m.type()==='error')report.errors.push('console: '+m.text());});page.on('dialog',d=>d.accept());
 await page.goto(base);await page.evaluate(()=>navigator.serviceWorker.ready);
 await page.locator('#import').setInputFiles({name:'pantry-math-test.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(backup()))});await page.waitForFunction(()=>document.querySelector('#status').textContent.includes('Backup restored'));
 return {context,page};
}
const state=page=>page.evaluate(async()=>{const a=await import('./app.js');await a.flushStorage();return a.currentState();});
const shot=async(page,name)=>{const path=`${out}/${name}.png`;await page.screenshot({path,fullPage:true});report.screenshots.push(path);};
const tab=(page,name)=>page.locator('#tab-'+name).click();
async function stock(page,{name,amount,unit,store='Sprouts',packageAmount='',packageUnit=''}){
 await tab(page,'pantry');await page.locator('#stock-name').fill(name);await page.locator('#stock-unit').fill(unit);await page.locator('#stock-unit').dispatchEvent('input');
 if(amount!==undefined){await page.locator('#stock-amount').fill(String(amount));await page.locator('#stock-amount').dispatchEvent('input');}
 await page.locator('#stock-store').selectOption(store);
 if(packageAmount){await page.locator('#stock-package-amount').fill(String(packageAmount));await page.locator('#stock-package-unit').fill(packageUnit);}
 await page.getByRole('button',{name:'Save stock / recount',exact:true}).click();await state(page);
}
async function addRecipe(page,name,store){
 await tab(page,'meals');await page.locator('#recipe-search').fill(name);await page.getByRole('button',{name:'Add ingredients for '+name+' to '+store,exact:true}).first().click();await state(page);
 return page.locator('#status').textContent();
}
async function listText(page,store){await tab(page,'list');await page.locator('[data-store="'+store+'"]').click();await state(page);return {items:await page.locator('#items').textContent(),covered:await page.locator('#covered-section').evaluate(e=>e.hidden?'':e.textContent)};}
const noOverflow=async(page,label)=>{const size=await page.evaluate(()=>({w:innerWidth,scroll:document.documentElement.scrollWidth}));report.layout.push({label,...size});assert.ok(size.scroll<=size.w,'horizontal overflow at '+label+' '+JSON.stringify(size));};
try{
 let {context,page}=await fresh();
 // Scenario 1: ½ lb grass-fed ground beef; recipe needs 2 lb lean ground beef.
 await stock(page,{name:'Grass-fed ground beef',amount:'1/2',unit:'lb'});let s=await state(page);assert.equal(s.pantry.find(p=>p.name==='Grass-fed ground beef').amount,.5);assert.match(await page.locator('#inventory-stock-list').textContent(),/½ lb/);
 let status=await addRecipe(page,'Test Beef Bowls','Sprouts');assert.match(status,/1 added; 1 reduced by pantry stock/);s=await state(page);const beef=s.lists.Sprouts.find(i=>i.name==='Lean ground beef');assert.equal(beef.amount,1.5);assert.equal(beef.quantity,'1½ lb');
 let list=await listText(page,'Sprouts');assert.match(list.items,/Lean ground beef.*1½ lb/s);assert.match(list.items,/Recipe needs 2 lb · You have ½ lb \(Grass-fed ground beef\) · Buying 1½ lb/);pass(1,'Sprouts list: Lean ground beef 1½ lb · "Recipe needs 2 lb · You have ½ lb (Grass-fed ground beef) · Buying 1½ lb" · status "'+status+'"');
 // Scenario 2: 18 eggs typed as "1.5 dozen eggs" in the batch box; recipe needs 6 eggs.
 await tab(page,'pantry');await page.locator('#inventory-batch summary').click();await page.locator('#inventory-batch-text').fill('1.5 dozen eggs');await page.getByRole('button',{name:'Review batch',exact:true}).click();assert.equal(await page.locator('#batch-0-amount').inputValue(),'18');assert.equal(await page.locator('#batch-0-unit').inputValue(),'each');await page.getByRole('button',{name:'Save reviewed rows',exact:true}).click();s=await state(page);assert.equal(s.pantry.find(p=>p.name==='eggs').amount,18);
 status=await addRecipe(page,'Test Omelette','Costco');assert.match(status,/0 added; 0 reduced by pantry stock; 1 fully covered by pantry \(not added\)/);list=await listText(page,'Costco');assert.doesNotMatch(list.items,/Eggs/);assert.match(list.covered,/Covered by your pantry · 1.*Eggs.*Recipe needs 6 each · You have 6 each \(eggs\)/s);assert.equal((await state(page)).lists.Costco.find(i=>i.name==='Eggs').amount,0);
 pass(2,'batch row read 18 each; Costco list shows no Eggs line; "Covered by your pantry · 1: Eggs · Recipe needs 6 each · You have 6 each (eggs)"; status "'+status+'"');
 // Scenario 3: ½ bag rice with package size 1 bag = 25 lb; recipe needs 2 lb rice.
 await tab(page,'pantry');await page.locator('#stock-name').fill('Rice');await page.locator('#stock-unit').fill('bag');await page.locator('#stock-unit').dispatchEvent('input');assert.equal(await page.locator('#stock-fractions').isVisible(),true);await page.locator('#stock-fraction-50').click();assert.equal(await page.locator('#stock-amount').inputValue(),'½');await page.locator('#stock-store').selectOption('Costco');await page.locator('#stock-package-amount').fill('25');await page.locator('#stock-package-unit').fill('lb');await shot(page,'pantry-form-390');await page.getByRole('button',{name:'Save stock / recount',exact:true}).click();s=await state(page);
 assert.equal(s.pantry.find(p=>p.name==='Rice').amount,.5);assert.deepEqual(s.planner.products.find(p=>p.name==='Rice').packages,[{unit:'bag',amount:25,to:'lb'}]);assert.match(await page.locator('#inventory-stock-list').textContent(),/Rice.*½ bag.*Package size: 1 bag = 25 lb/s);
 status=await addRecipe(page,'Test Rice Bowl','Costco');assert.match(status,/1 fully covered by pantry \(not added\)/);list=await listText(page,'Costco');assert.doesNotMatch(list.items,/Rice/);assert.match(list.covered,/Rice.*Recipe needs 2 lb · You have 2 lb \(Rice\)/s);pass(3,'chip ½ → "½ bag"; row shows "Package size: 1 bag = 25 lb"; Costco list has no Rice line; covered: "Recipe needs 2 lb · You have 2 lb (Rice)"; status "'+status+'"');
 // Scenario 4: 1 bag spinach, no package size; recipe needs 2 cup spinach.
 await stock(page,{name:'Spinach',amount:'1',unit:'bag'});status=await addRecipe(page,'Test Salad','Sprouts');assert.match(status,/1 added; 0 reduced by pantry stock; 0 fully covered by pantry \(not added\); 1 flagged/);list=await listText(page,'Sprouts');assert.match(list.items,/Spinach.*2 cup/s);assert.match(list.items,/Can't compare: you have 1 bag \(Spinach\), recipe needs 2 cup\. Set a package size\./);pass(4,'Sprouts list: Spinach 2 cup, flagged "Can\'t compare: you have 1 bag (Spinach), recipe needs 2 cup. Set a package size."; status "'+status+'"');
 // Scenario 5: unsalted butter 1 lb; recipe needs salted butter 4 oz.
 await stock(page,{name:'Unsalted butter',amount:'1',unit:'lb'});status=await addRecipe(page,'Test Toast','Sprouts');assert.match(status,/1 added; 0 reduced by pantry stock; 0 fully covered/);s=await state(page);const butter=s.lists.Sprouts.find(i=>i.name==='Salted butter');assert.equal(butter.quantity,'4 oz');assert.equal(butter.recipeStock.have,'0');list=await listText(page,'Sprouts');assert.match(list.items,/Salted butter.*4 oz/s);assert.doesNotMatch(list.items,/Unsalted butter/);pass(5,'Sprouts list: Salted butter 4 oz, nothing counted (have "0"); status "'+status+'"');
 await shot(page,'shopping-sprouts-390');await noOverflow(page,'Shopping Sprouts 390');await listText(page,'Costco');await page.locator('#covered-section summary').click();await shot(page,'shopping-costco-covered-390');await noOverflow(page,'Shopping Costco 390');await tab(page,'pantry');await noOverflow(page,'Pantry 390');
 // Offline: the v9 service worker serves the app with the state intact.
 await page.waitForFunction(()=>navigator.serviceWorker.controller!==null);const caches=await page.evaluate(async()=>{const keys=await window.caches.keys();return {keys,count:(await (await window.caches.open('grocery-v14-search-checkoff')).keys()).length};});assert.deepEqual(caches.keys,['grocery-v14-search-checkoff']);assert.ok(caches.count>=40,'cached assets '+caches.count);
 const saved=await state(page);await context.setOffline(true);await page.reload();assert.deepEqual(await state(page),saved);await context.setOffline(false);report.cache=caches;console.log('PASS offline reload on cache grocery-v14-search-checkoff with '+caches.count+' assets');
 await context.close();
 // Scenario 6: two recipes each need 1 lb ground beef, pantry has 1 lb — in a fresh profile.
 ({context,page}=await fresh());await stock(page,{name:'Grass-fed ground beef',amount:'1',unit:'lb'});
 const first=await addRecipe(page,'Test Tacos','Sprouts');assert.match(first,/1 fully covered/);const second=await addRecipe(page,'Test Chili','Sprouts');assert.match(second,/0 added; 1 reduced by pantry stock; 0 fully covered.*1 existing lines updated/);
 s=await state(page);const beefLines=s.lists.Sprouts.filter(i=>/ground beef/i.test(i.name));assert.equal(beefLines.reduce((t,i)=>t+i.amount,0),1);assert.equal(beefLines.length,1,'one line named Ground beef holds both recipes');assert.equal(beefLines[0].recipeRequired,'2 lb');assert.equal(beefLines[0].quantity,'1 lb');
 list=await listText(page,'Sprouts');assert.match(list.items,/Ground beef.*1 lb/s);assert.match(list.items,/Recipe needs 2 lb · You have 1 lb \(Grass-fed ground beef\) · Buying 1 lb/);
 await addRecipe(page,'Test Tacos','Sprouts');assert.equal((await state(page)).lists.Sprouts.filter(i=>/ground beef/i.test(i.name)).reduce((t,i)=>t+i.amount,0),1);pass(6,'Sprouts list: Ground beef 1 lb total (need 2 lb, have 1 lb), not 2; re-tapping Test Tacos leaves 1 lb; first status "'+first+'", second "'+second+'"');
 // Desktop width: same screens, no overflow.
 await page.setViewportSize({width:1440,height:1000});await listText(page,'Sprouts');await noOverflow(page,'Shopping 1440');await shot(page,'shopping-sprouts-1440');await tab(page,'pantry');await page.locator('#stock-unit').fill('bag');await page.locator('#stock-unit').dispatchEvent('input');await noOverflow(page,'Pantry 1440');await shot(page,'pantry-form-1440');
 // Clear the test data: a fresh seed replaces it.
 await page.locator('#import').setInputFiles({name:'clear.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(seed()))});await page.waitForFunction(()=>document.querySelector('#status').textContent.includes('Backup restored'));const cleared=await state(page);assert.equal(cleared.pantry.length,0);assert.ok(cleared.recipes.every(r=>!r.id.startsWith('test-')));report.cleared=true;
 await context.close();
 assert.deepEqual(report.errors,[]);report.result='PASS';
}catch(e){report.result='FAIL';report.failure=e.stack;throw e;}
finally{await writeFile(out+'/report.json',JSON.stringify(report,null,2));console.log(JSON.stringify({result:report.result,layout:report.layout,errors:report.errors,screenshots:report.screenshots},null,2));await browser.close();}
