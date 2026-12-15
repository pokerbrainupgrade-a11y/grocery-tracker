// The brief's full walkthrough (§9), as a person would do it, on a fresh browser profile with no imported data:
// cook "Ancestral Blend Beef Enchiladas with Siete Red Sauce" end to end at 6 servings (gather, every step, the
// bake timer, three terms, a refresh midway, finish, copy, reset), then Quincy Choco Chip Cookies (Family) and
// Cheesy Chicken Patties (a Saved Video with no amounts).
// PLAYWRIGHT_MODULE=<playwright/index.mjs> PAGES_URL=https://pokerbrainupgrade-a11y.github.io/grocery-tracker/ node tests/live-walkthrough-browser.mjs
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const base=process.env.PAGES_URL||'http://127.0.0.1:8792/grocery-tracker/',out=process.env.PAGES_OUT||'local-playwright-results/walkthrough';
await mkdir(out,{recursive:true});
const ENCH='Ancestral Blend Beef Enchiladas with Siete Red Sauce',COOK='Quincy Choco Chip Cookies',VIDEO='Cheesy Chicken Patties (No Leftovers)';
const browser=await chromium.launch(),errors=[],log=[];
const context=await browser.newContext({viewport:{width:390,height:844},permissions:['clipboard-read','clipboard-write']}),page=await context.newPage();
page.on('pageerror',e=>errors.push('pageerror: '+e.message));page.on('console',m=>{if(m.type()==='error')errors.push('console: '+m.text());});
page.on('dialog',d=>{log.push('dialog: '+d.message());d.accept();});
const settle=()=>page.waitForTimeout(300),primary=()=>page.locator('#cook-foot .cook-primary');
const stepAt=async()=>{const m=(await page.locator('.cook-step-count').textContent()).match(/Step (\d+) of (\d+)/);return {i:+m[1],of:+m[2]};};
async function open(name,family){
 if(family){await page.locator('#tab-family').click();await page.locator('#family-search').fill(name);await page.locator(`#family-recipes button.cook-start[aria-label$="— ${name}"]`).click();}
 else{await page.locator('#tab-meals').click();await page.locator('#recipe-search').fill(name);await page.getByRole('button',{name:'View recipe '+name,exact:true}).first().click();await page.locator('#recipe-dialog .cook-start').click();}
 await page.locator('#cook-dialog[open]').waitFor();await settle();
}
async function gatherAll(){const boxes=page.locator('#cook-body .cook-check input');const n=await boxes.count();for(let i=0;i<n;i++)if(!(await boxes.nth(i).isChecked()))await boxes.nth(i).check();return n;}
async function toSteps(){for(let i=0;i<10&&!(await page.locator('.cook-step-text').count());i++){
 if(await page.locator('#cook-body h2',{hasText:/Ingredients|Equipment/}).count())log.push('gathered '+await gatherAll()+' on '+(await page.locator('#cook-body h2').first().textContent()).trim());
 await primary().click();await settle();}}
try{
 await page.goto(base);await page.evaluate(()=>navigator.serviceWorker.ready);await page.locator('#tab-meals').waitFor();
 log.push('cache '+await page.evaluate(async()=>(await caches.keys()).join(',')));
 // Enchiladas
 await open(ENCH);const credit=(await page.locator('#cook-body .cook-credit').first().textContent()).trim();log.push('overview photo credit: '+credit);
 await primary().click();await settle();
 for(let i=0;i<2;i++)await page.getByRole('button',{name:'More servings'}).click();
 assert.equal((await page.locator('.cook-servings-value').textContent()).trim(),'6');log.push('servings 6');
 await primary().click();await settle();await toSteps();
 const {of}=await stepAt();const terms=[];let refreshed=false,timer=null;
 for(let n=1;n<=of;n++){
  const {i}=await stepAt();assert.equal(i,n);const text=(await page.locator('.cook-step-text').textContent()).trim();
  const photo=await page.locator('.cook-step-photo img').count();log.push('step '+n+': '+text.slice(0,90)+(photo?' [photo]':''));
  const start=page.getByRole('button',{name:/^Start timer/});if(await start.count()&&/bake/i.test(text)){await start.first().click();await settle();timer=(await page.locator('#cook-body .cook-timer-clock').first().textContent()).trim();log.push('bake timer started at '+timer);}
  const term=page.locator('.cook-step-text button.cook-term');
  if(terms.length<3&&await term.count()){const word=(await term.first().textContent()).trim();if(!terms.includes(word.toLowerCase())){await term.first().click();await page.locator('#cook-sheet[open]').waitFor();const h=(await page.locator('#cook-sheet-body h2,#cook-sheet-body h3').first().textContent()).trim();await page.getByRole('button',{name:'Back to the step'}).click();await settle();assert.equal((await stepAt()).i,n,'back to the same step');terms.push(word.toLowerCase());log.push('term "'+word+'" → sheet "'+h+'" → back on step '+n);}}
  if(n===Math.ceil(of/2)&&!refreshed){
   await page.reload();await page.evaluate(()=>navigator.serviceWorker.ready);await page.locator('#tab-meals').waitFor();await settle();
   await page.locator('#tab-meals').click();await page.locator('#recipe-search').fill(ENCH);await page.getByRole('button',{name:'View recipe '+ENCH,exact:true}).first().click();
   const label=(await page.locator('#recipe-dialog .cook-start').textContent()).trim();await page.locator('#recipe-dialog .cook-start').click();await page.locator('#cook-dialog[open]').waitFor();await settle();
   assert.equal((await stepAt()).i,n,'refresh restores the step');refreshed=true;log.push('refresh at step '+n+': button "'+label+'", reopened on step '+(await stepAt()).i);
  }
  await primary().click();await settle();
 }
 await page.getByRole('heading',{name:'Mission accomplished!'}).waitFor();log.push('finished: '+(await page.locator('#cook-body .cook-count-text').textContent()).trim());
 assert.ok(terms.length>=3,'three terms tapped: '+terms.join(', '));assert.ok(timer,'bake timer started');
 await page.getByRole('button',{name:'Copy complete recipe'}).click();await settle();
 const copied=await page.evaluate(()=>navigator.clipboard.readText());await writeFile(out+'/copied-enchiladas-6.txt',copied);
 assert.ok(copied.includes(ENCH)&&copied.includes('24 oz'),'copy has the name and the 6-serving beef amount');log.push('copied '+copied.split('\n').length+' lines, includes "24 oz"');
 await page.screenshot({path:out+'/enchiladas-done-390.png'});
 await page.getByRole('button',{name:'Make another batch'}).click();await settle();
 const reset=await page.evaluate(()=>new Promise(r=>{const q=indexedDB.open('grocery-tracker-v8',1);q.onsuccess=()=>{const g=q.result.transaction('device').objectStore('device').get('snapshot');g.onsuccess=()=>r(Object.values(g.result.state.cookSessions||{}).map(s=>({done:s.done.length,completed:s.completed})));};}));
 log.push('after Make another batch: sessions '+JSON.stringify(reset));
 await page.locator('#cook-close').click();await settle();
 // Family
 await open(COOK,true);await toSteps();{const {of}=await stepAt();for(let i=0;i<of;i++){await primary().click();await settle();}}
 await page.getByRole('heading',{name:'Mission accomplished!'}).waitFor();log.push(COOK+': '+(await page.locator('#cook-body .cook-count-text').textContent()).trim());
 await page.screenshot({path:out+'/cookies-done-390.png'});await page.locator('#cook-close').click();await settle();
 // Saved Video, no amounts
 await open(VIDEO);await primary().click();await settle();
 if(await page.locator('#cook-body h2',{hasText:'Choose how much'}).count()){await primary().click();await settle();}
 const amounts=await page.locator('#cook-body .cook-check .cook-amount').allTextContents();log.push(VIDEO+' amounts: '+[...new Set(amounts.map(a=>a.trim()))].join(' | '));
 await toSteps();{const {of}=await stepAt();for(let i=0;i<of;i++){await primary().click();await settle();}}
 await page.getByRole('heading',{name:'Mission accomplished!'}).waitFor();log.push(VIDEO+': '+(await page.locator('#cook-body .cook-count-text').textContent()).trim());
 await page.screenshot({path:out+'/video-done-390.png'});
 assert.deepEqual(errors,[]);
 log.push('PASS');
}catch(e){log.push('FAIL '+e.message.split('\n')[0]);process.exitCode=1;}
finally{await writeFile(out+'/walkthrough.json',JSON.stringify({url:base,date:new Date().toISOString(),log,errors},null,2));console.log(log.join('\n'));await browser.close();}
