// Acceptance checks 1–20 of docs/2026-12-14_Guided_Recipe_Cards_Sprint_v1.md §9, in a real browser against the built app.
// Synthetic data only: every check starts from a fresh browser profile and imports a seed backup with one recipe tagged test:true.
// Serve dist/ under /grocery-tracker/ (or point at the live site), then:
// PLAYWRIGHT_MODULE=<path to playwright/index.mjs> PAGES_URL=http://127.0.0.1:8792/grocery-tracker/ node tests/acceptance-browser.mjs
// Each check is recorded as pass or fail with what was seen, in local-playwright-results/acceptance/report.json.
import assert from 'node:assert/strict';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {seed} from '../model.js';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const base=process.env.PAGES_URL||'http://127.0.0.1:8792/grocery-tracker/',out=process.env.PAGES_OUT||'local-playwright-results/acceptance';
const only=process.env.ONLY?process.env.ONLY.split(',').map(Number):null;
await mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:true,...process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}});
const results=[],errors=[];
const ENCH='Ancestral Blend Beef Enchiladas with Siete Red Sauce',CARN='Crispy Pork Carnitas with Cilantro-Lime Slaw',COOK='Quincy Choco Chip Cookies';
const SOUP='Roasted Tomato & Red Pepper Soup with Grilled Cheese',CHILI='Grass-Fed Beef Chili — Editable Base',SKILLET='Pasture-Raised Egg & Avocado Skillet',VIDEO='Cheesy Chicken Patties (No Leftovers)',NEW='Test Added Rice Bowl';
const FAMILY=new Set([COOK]);

function backup(){const s=seed();s.recipes.unshift({id:'test-added-rice-bowl',name:NEW,ingredients:'Rice | 1 | cup\nWater | 2 | cup',notes:'test:true\n1. Rinse 1 cup rice.\n2. Simmer covered 15 minutes.',baseServings:2,minutes:20,kind:'Side',url:''});return s;}
async function fresh({width=390,clock=null,permissions=[],data=JSON.stringify(backup())}={}){
 const context=await browser.newContext({viewport:{width,height:width<800?844:900},serviceWorkers:'allow',permissions});
 if(clock)await context.clock.install({time:clock});
 const page=await context.newPage();page.dialogAnswer='accept';page.dialogs=[];
 page.on('pageerror',e=>errors.push(width+' pageerror: '+e.message));page.on('console',m=>{if(m.type()==='error')errors.push(width+' console: '+m.text());});
 page.on('dialog',d=>{page.dialogs.push(d.message());if(d.type()==='confirm'&&!/Replace this device/.test(d.message())&&page.dialogAnswer==='dismiss')d.dismiss();else d.accept();});
 await page.goto(base);await page.evaluate(()=>navigator.serviceWorker.ready);
 await page.locator('#import').setInputFiles({name:'acceptance-test.json',mimeType:'application/json',buffer:Buffer.from(data)});
 await page.waitForFunction(()=>/Backup restored|Import failed/.test(document.querySelector('#status').textContent));
 return {context,page};
}
const settle=page=>page.waitForTimeout(250);
const readState=page=>page.evaluate(()=>new Promise((resolve,reject)=>{const r=indexedDB.open('grocery-tracker-v8',1);r.onsuccess=()=>{const q=r.result.transaction('device','readonly').objectStore('device').get('snapshot');q.onsuccess=()=>{resolve(q.result.state);r.result.close();};q.onerror=()=>reject(q.error);};r.onerror=()=>reject(r.error);}));
const primary=page=>page.locator('#cook-foot .cook-primary');
const backBtn=page=>page.locator('#cook-foot .cook-back');
const countText=async page=>(await page.locator('#cook-body .cook-count-text').first().textContent()).trim();
async function openCard(page,name){
 if(FAMILY.has(name)){await page.locator('#tab-family').click();await page.locator('#family-search').fill(name);await page.locator(`#family-recipes button.cook-start[aria-label$="— ${name}"]`).click();}
 else{await page.locator('#tab-meals').click();await page.locator('#recipe-search').fill(name);await page.getByRole('button',{name:'View recipe '+name,exact:true}).first().click();await page.locator('#recipe-dialog .cook-start').click();}
 await page.locator('#cook-dialog[open]').waitFor();await settle(page);
}
async function closeCard(page){await page.locator('#cook-close').click();await page.locator('#cook-dialog:not([open])').waitFor({state:'attached'});await settle(page);}
async function reload(page){await page.reload();await page.evaluate(()=>navigator.serviceWorker.ready);await page.locator('#tab-meals').waitFor();await settle(page);}
async function toView(page,heading){for(let i=0;i<6;i++){if(await page.locator('#cook-body h2',{hasText:heading}).count())return;await primary(page).click();await settle(page);}throw Error('never reached '+heading);}
async function toSteps(page){for(let i=0;i<8&&!(await page.locator('.cook-step-text').count());i++){const anyway=page.getByRole('button',{name:'Start anyway'});if(await anyway.count())await anyway.click();else await primary(page).click();await settle(page);}}
const stepAt=async page=>{const m=(await page.locator('.cook-step-count').textContent()).match(/Step (\d+) of (\d+)/);return {i:+m[1],of:+m[2]};};
async function toStep(page,n){await toSteps(page);for(let guard=0;guard<40;guard++){const {i}=await stepAt(page);if(i===n)return;if(i<n)await primary(page).click();else await backBtn(page).click();await settle(page);}throw Error('never reached step '+n);}
async function toOptions(page){for(let i=0;i<20;i++){if(await page.locator('#cook-body h2',{hasText:'Choose how much'}).count())return;await backBtn(page).click();await settle(page);}throw Error('never reached the options');}
async function toOverview(page){for(let i=0;i<20;i++){if(await page.getByRole('button',{name:'Start over'}).count()||await page.locator('#cook-body .cook-facts').count())return;await backBtn(page).click();await settle(page);}}
const timerBox=page=>page.locator('#cook-body .cook-timer').first();
const timerClock=async page=>(await timerBox(page).locator('.cook-timer-clock').textContent()).trim();
const timerState=async page=>(await timerBox(page).locator('.cook-timer-state').textContent()).trim();
const toSeconds=c=>c.split(':').map(Number).reduce((a,b)=>a*60+b,0);
async function layout(page,label){
 const r=await page.evaluate(()=>{
  const d=document.querySelector('#cook-dialog'),vw=innerWidth,bad=[];
  for(const el of d.querySelectorAll('button,input,summary,a')){const b=el.getBoundingClientRect();if(!b.width||el.closest('[hidden]'))continue;if(b.left<-1||b.right>vw+1)bad.push('outside: '+(el.textContent||el.type).trim());if(b.height<47.5&&!el.matches('input[type=checkbox],input[type=radio],.cook-term'))bad.push('under 48px: '+(el.textContent||el.type).trim());}
  for(const el of d.querySelectorAll('.cook-body *')){if(el.scrollWidth>el.clientWidth+1&&getComputedStyle(el).overflowX==='visible'&&el.clientWidth>0&&!['svg','path','image'].includes(el.tagName.toLowerCase()))bad.push('overflow: '+el.className);}
  for(const b of document.querySelectorAll('#cook-foot button'))if(b.getBoundingClientRect().height<55.5)bad.push('main button under 56px: '+b.textContent);
  const body=document.querySelector('#cook-body');return {scroll:document.documentElement.scrollWidth,vw,dialog:d.scrollWidth-d.clientWidth,body:body.scrollWidth-body.clientWidth,bad};
 });
 assert.ok(r.scroll<=r.vw&&r.dialog<=0&&r.body<=0,'horizontal overflow at '+label+' '+JSON.stringify(r));assert.deepEqual(r.bad,[],label);
}
async function check(n,name,fn){
 if(only&&!only.includes(n))return;
 const before=errors.length;
 try{const saw=await fn();if(errors.length>before)throw Error('console errors: '+errors.slice(before).join(' | '));results.push({n,name,pass:true,saw});console.log('PASS '+n+' '+name+' — '+saw);}
 catch(e){results.push({n,name,pass:false,saw:e.message.split('\n').slice(0,6).join(' ')});console.log('FAIL '+n+' '+name+' — '+e.message.split('\n')[0]);}
}

try{
await check(1,'Recipes from all five groups plus a newly added one render through the same component',async()=>{
 const {context,page}=await fresh(),seen=[];
 for(const name of [CHILI,ENCH,CARN,COOK,VIDEO,NEW]){
  await openCard(page,name);
  assert.equal((await page.locator('#cook-title').textContent()).trim(),name);
  await toSteps(page);const {of}=await stepAt(page);assert.ok(of>0);
  assert.equal(await page.locator('#cook-dialog .cook-step-text').count(),1);
  seen.push(name.split(' ').slice(0,3).join(' ')+': '+of+' steps');await closeCard(page);
 }
 await context.close();return seen.join('; ')+' — all in #cook-dialog';
});

await check(2,'Ingredient checkboxes check, uncheck, count and persist',async()=>{
 const {context,page}=await fresh();await openCard(page,ENCH);await toView(page,'Ingredients');
 const boxes=page.locator('#cook-body .cook-check input'),n=await boxes.count();
 for(let i=0;i<3;i++)await boxes.nth(i).check();assert.equal(await countText(page),'3 of '+n+' gathered');
 await boxes.nth(1).uncheck();assert.equal(await countText(page),'2 of '+n+' gathered');await settle(page);
 await reload(page);await openCard(page,ENCH);
 assert.equal(await countText(page),'2 of '+n+' gathered');
 assert.deepEqual([await boxes.nth(0).isChecked(),await boxes.nth(1).isChecked(),await boxes.nth(2).isChecked()],[true,false,true]);
 await context.close();return 'checked 3, unchecked 1 → "2 of '+n+' gathered"; after reload the same two boxes were still checked';
});

await check(3,'Optional ingredients do not block completion (roasted tomato pepper soup)',async()=>{
 const {context,page}=await fresh();await openCard(page,SOUP);await toView(page,'Ingredients');
 const rows=page.locator('#cook-body .cook-check'),n=await rows.count();let optional=0;
 for(let i=0;i<n;i++){const isOpt=await rows.nth(i).locator('.cook-tag',{hasText:'Optional'}).count();if(isOpt)optional++;else await rows.nth(i).locator('input').check();}
 assert.ok(optional>=2,'optional rows shown: '+optional);
 assert.equal(await countText(page),(n-optional)+' of '+(n-optional)+' gathered');
 await primary(page).click();await settle(page);
 if(await page.locator('#cook-body h2',{hasText:'Equipment'}).count()){await primary(page).click();await settle(page);}
 assert.equal(await page.getByRole('button',{name:'Start anyway'}).count(),0,'no unchecked warning');
 assert.equal(await page.locator('.cook-step-text').count(),1);
 await context.close();return n+' rows, '+optional+' marked Optional and left unchecked; counter read '+(n-optional)+' of '+(n-optional)+' and the steps opened with no warning';
});

await check(4,'Equipment checkboxes check, uncheck, count and persist',async()=>{
 const {context,page}=await fresh();await openCard(page,ENCH);await toView(page,'Equipment');
 const boxes=page.locator('#cook-body .cook-check input'),n=await boxes.count();
 await boxes.nth(0).check();await boxes.nth(2).check();assert.equal(await countText(page),'2 of '+n+' ready');
 await boxes.nth(0).uncheck();assert.equal(await countText(page),'1 of '+n+' ready');await settle(page);
 await reload(page);await openCard(page,ENCH);assert.equal(await countText(page),'1 of '+n+' ready');assert.equal(await boxes.nth(2).isChecked(),true);
 await context.close();return '"2 of '+n+' ready" → uncheck → "1 of '+n+' ready", kept after reload';
});

await check(5,'Counters, bars and step segments are accurate throughout',async()=>{
 const {context,page}=await fresh();await openCard(page,ENCH);await toView(page,'Ingredients');
 const boxes=page.locator('#cook-body .cook-check input'),n=await boxes.count();
 for(let i=0;i<4;i++){await boxes.nth(i).check();const bar=page.locator('#cook-body progress').first();assert.equal(Number(await bar.getAttribute('value')),i+1);assert.equal(Number(await bar.getAttribute('max')),n);}
 await toSteps(page);const {of}=await stepAt(page);
 for(let k=1;k<=4;k++){
  const states=await page.locator('.cook-segments li').evaluateAll(l=>l.map(x=>x.dataset.state));
  assert.equal(states.length,of);assert.equal(states.filter(s=>s==='done').length,k-1);assert.equal(states.filter(s=>s==='current').length,1);assert.equal(states.indexOf('current'),k-1);
  await primary(page).click();await settle(page);
 }
 await context.close();return 'bar value/max tracked 1–4 of '+n+'; '+of+' segments with done = steps completed and one current segment at each of steps 1–4';
});

await check(6,'Back and Complete step work; Back does not reset anything',async()=>{
 const {context,page}=await fresh();await openCard(page,ENCH);await toView(page,'Ingredients');
 await page.locator('#cook-body .cook-check input').nth(0).check();await toStep(page,3);
 const before=(await readState(page)).cookSessions['healthy-20261212-siete-enchiladas'];
 await backBtn(page).click();await settle(page);
 assert.match(await page.locator('.cook-step-count').textContent(),/^Step 2 of \d+ · done/);
 const after=(await readState(page)).cookSessions['healthy-20261212-siete-enchiladas'];
 assert.deepEqual(after.done,before.done);assert.deepEqual(after.gathered,before.gathered);
 await primary(page).click();await settle(page);assert.equal((await stepAt(page)).i,3);
 await context.close();return 'Back from step 3 showed "Step 2 … · done"; done steps '+JSON.stringify(after.done)+' and gathered '+JSON.stringify(after.gathered)+' unchanged; Complete step moved to step 3';
});

await check(7,'A variation updates every affected step, time and amount (carnitas low ↔ high)',async()=>{
 const {context,page}=await fresh();await openCard(page,CARN);
 const time=async()=>(await page.locator('#cook-body .cook-facts li').nth(1).textContent()).trim();
 const lowTime=await time();assert.match(lowTime,/7–8 hours on low/);
 await primary(page).click();await settle(page);await page.getByLabel('High · about 4 hours').check();await settle(page);
 await backBtn(page).click();await settle(page);const highTime=await time();assert.match(highTime,/4 hours 15 minutes on high/);
 await toStep(page,3);const highText=(await page.locator('.cook-step-text').textContent()).trim();assert.match(highText,/high for about 4 hours/);
 assert.equal((await page.locator('.cook-timer-label').textContent()).trim(),'4 hours');assert.equal(await timerClock(page),'4:00:00');
 await toOptions(page);await page.getByLabel('Low · 7–8 hours').check();await settle(page);
 await toStep(page,3);const lowText=(await page.locator('.cook-step-text').textContent()).trim();assert.match(lowText,/low for 7–8 hours/);assert.equal(await timerClock(page),'7:00:00');
 await context.close();return 'overview "'+lowTime+'" → "'+highTime+'"; step 3 "'+highText+'" with a 4:00:00 timer; back to low: "'+lowText+'" with 7:00:00';
});

await check(8,'Changing servings updates the checklist and the amounts inside step sentences',async()=>{
 const {context,page}=await fresh();await openCard(page,ENCH);await primary(page).click();await settle(page);
 await page.getByRole('button',{name:'More servings'}).click();await page.getByRole('button',{name:'More servings'}).click();
 assert.equal((await page.locator('.cook-servings-value').textContent()).trim(),'6');
 await toView(page,'Ingredients');const spinach=(await page.locator('#cook-body .cook-check',{hasText:'baby spinach'}).locator('.cook-amount').textContent()).trim();assert.equal(spinach,'3 cup');
 await toStep(page,6);const text=(await page.locator('.cook-step-text').textContent()).trim();
 assert.equal(text,'Stir in 3 cup baby spinach until it wilts. Then stir in ¾ cup of the enchilada sauce.');
 await toStep(page,4);const beef=(await page.locator('.cook-step-text').textContent()).trim();assert.match(beef,/^Add 24 oz Ancestral Blend beef/);
 await context.close();return '6 servings: checklist spinach "'+spinach+'"; step 6 "'+text+'"; step 4 "'+beef.slice(0,40)+'…"';
});

await check(9,'Timers start, pause, resume, reset; two run at once',async()=>{
 const {context,page}=await fresh();await openCard(page,ENCH);await toStep(page,3);
 assert.equal(await timerClock(page),'4:00');
 await page.getByRole('button',{name:/^Start timer/}).click();await page.waitForTimeout(1300);assert.equal(await timerState(page),'Running');const running=toSeconds(await timerClock(page));assert.ok(running<240&&running>=237,'counting down: '+running);
 await page.getByRole('button',{name:/^Pause timer/}).click();const paused=await timerClock(page);await page.waitForTimeout(1500);assert.equal(await timerClock(page),paused);assert.equal(await timerState(page),'Paused');
 await page.getByRole('button',{name:/^Resume timer/}).click();await page.waitForTimeout(1200);assert.ok(toSeconds(await timerClock(page))<toSeconds(paused),'resumed counting');
 await page.getByRole('button',{name:/^Reset timer/}).click();assert.equal(await timerClock(page),'4:00');assert.match(await timerState(page),/Starts at the low end/);
 await page.getByRole('button',{name:/^Start timer/}).click();await toStep(page,11);await page.getByRole('button',{name:/^Start timer/}).click();await settle(page);
 const timers=Object.values((await readState(page)).cookSessions['healthy-20261212-siete-enchiladas'].timers);assert.deepEqual(timers.map(t=>t.status),['running','running']);
 await closeCard(page);const strip=(await page.locator('#cook-strip').textContent()).trim();assert.match(strip,/\+1 more/);
 await context.close();return 'paused clock held at '+paused+'; reset returned 4:00; soften and bake timers both running; strip read "'+strip+'"';
});

await check(10,'Timers are right after 10 minutes in the background and after a reload',async()=>{
 const start=new Date('2026-12-14T18:00:00-07:00');const {context,page}=await fresh({clock:start});
 await openCard(page,ENCH);await toStep(page,11);await page.getByRole('button',{name:/^Start timer/}).click();await settle(page);
 const startClock=toSeconds(await timerClock(page));
 await page.evaluate(()=>{Object.defineProperty(document,'visibilityState',{value:'hidden',configurable:true});document.dispatchEvent(new Event('visibilitychange'));});
 await page.clock.setSystemTime(new Date(start.getTime()+10*60000+5000));
 await page.evaluate(()=>{Object.defineProperty(document,'visibilityState',{value:'visible',configurable:true});document.dispatchEvent(new Event('visibilitychange'));});
 await page.clock.runFor(600);const afterBg=toSeconds(await timerClock(page));
 assert.ok(Math.abs(afterBg-(startClock-600))<=2,'after 10 min: '+afterBg+' expected ≈'+(startClock-600));
 await reload(page);await openCard(page,ENCH);const afterReload=toSeconds(await timerClock(page));assert.ok(Math.abs(afterReload-(startClock-600))<=3,'after reload: '+afterReload);
 await page.getByRole('button',{name:/^Pause timer/}).click();const pausedAt=await timerClock(page);
 await page.clock.setSystemTime(new Date(start.getTime()+15*60000));await reload(page);await openCard(page,ENCH);
 assert.equal(await timerClock(page),pausedAt);assert.equal(await timerState(page),'Paused');
 await context.close();return 'bake timer '+startClock+' s → '+afterBg+' s after 10 min hidden → '+afterReload+' s after reload; paused at '+pausedAt+' stayed '+pausedAt+' across a reload 5 min later';
});

await check(11,'A finished timer alerts and does not advance the step; a missed one says how long ago',async()=>{
 const start=new Date('2026-12-14T18:00:00-07:00');const {context,page}=await fresh({clock:start});
 await openCard(page,ENCH);await toStep(page,3);await page.getByRole('button',{name:/^Start timer/}).click();await settle(page);
 await page.clock.setSystemTime(new Date(start.getTime()+241000));await page.clock.runFor(600);
 await page.locator('#cook-banner:not([hidden])').waitFor();const banner=(await page.locator('#cook-banner .cook-banner-text').textContent()).trim();
 assert.match(banner,/^Timer done:/);assert.equal((await stepAt(page)).i,3);const state=await timerState(page);
 await page.getByRole('button',{name:'Dismiss'}).click();
 await toStep(page,11);await page.getByRole('button',{name:/^Start timer/}).click();await settle(page);await closeCard(page);
 await page.clock.setSystemTime(new Date(start.getTime()+241000+18*60000+6*60000));await page.clock.runFor(600);
 const strip=(await page.locator('#cook-strip').textContent()).trim();
 await openCard(page,ENCH);const missed=await timerState(page);assert.match(missed,/Finished \d+ min ago/);
 await context.close();return 'banner "'+banner+'", still on step 3, timer said "'+state+'"; missed bake timer: strip "'+strip+'", step said "'+missed+'"';
});

await check(12,'Refresh mid-recipe restores the same step, checks and timer',async()=>{
 const {context,page}=await fresh();await openCard(page,ENCH);await toView(page,'Ingredients');
 for(let i=0;i<3;i++)await page.locator('#cook-body .cook-check input').nth(i).check();
 await toStep(page,3);await page.getByRole('button',{name:/^Start timer/}).click();await toStep(page,4);await settle(page);
 const before=(await readState(page)).cookSessions['healthy-20261212-siete-enchiladas'];
 await reload(page);await page.locator('#tab-meals').click();await page.locator('#recipe-search').fill(ENCH);await page.getByRole('button',{name:'View recipe '+ENCH,exact:true}).first().click();
 const label=(await page.locator('#recipe-dialog .cook-start').textContent()).trim();await page.locator('#recipe-dialog .cook-start').click();await page.locator('#cook-dialog[open]').waitFor();await settle(page);
 const at=await stepAt(page),after=(await readState(page)).cookSessions['healthy-20261212-siete-enchiladas'];
 assert.equal(at.i,4);assert.deepEqual(after.gathered,before.gathered);assert.deepEqual(after.timers,before.timers);
 await context.close();return 'button read "'+label+'"; reopened on step 4 with '+after.gathered.length+' gathered and the step 3 timer still running to the same end time';
});

await check(13,'Two recipes in progress stay independent; resetting one leaves the other',async()=>{
 const {context,page}=await fresh();await openCard(page,ENCH);await toStep(page,2);await closeCard(page);
 await openCard(page,CARN);await toStep(page,2);
 const before=(await readState(page)).cookSessions;
 await toOverview(page);await page.getByRole('button',{name:'Start over'}).click();await settle(page);
 const after=(await readState(page)).cookSessions;
 assert.deepEqual(after['healthy-20261212-siete-enchiladas'],before['healthy-20261212-siete-enchiladas']);
 assert.deepEqual(after['aip-20261009-carnitas'].done,[]);assert.ok(before['aip-20261009-carnitas'].done.length===1);
 await context.close();return 'carnitas reset from '+before['aip-20261009-carnitas'].done.length+' done step to 0; the enchiladas session was byte-for-byte unchanged';
});

await check(14,'Completion screen is correct; Make another batch asks first',async()=>{
 const {context,page}=await fresh();await openCard(page,COOK);await toSteps(page);const {of}=await stepAt(page);
 for(let i=0;i<of;i++){await primary(page).click();await settle(page);}
 await page.getByRole('heading',{name:'Mission accomplished!'}).waitFor();const count=(await page.locator('#cook-body .cook-count-text').textContent()).trim();assert.equal(count,of+' of '+of+' steps completed');
 page.dialogAnswer='dismiss';const n=page.dialogs.length;await page.getByRole('button',{name:'Make another batch'}).click();await settle(page);
 assert.equal(page.dialogs.length,n+1);assert.match(page.dialogs.at(-1),/Start Quincy Choco Chip Cookies again\?/);assert.equal(await page.getByRole('heading',{name:'Mission accomplished!'}).count(),1,'dismissing keeps the finished screen');
 page.dialogAnswer='accept';await page.getByRole('button',{name:'Make another batch'}).click();await settle(page);
 const s=(await readState(page)).cookSessions['family-20261009-1'];assert.deepEqual(s.done,[]);assert.equal(s.completed,null);
 await context.close();return '"Mission accomplished!", "'+count+'"; Make another batch asked "'+page.dialogs.at(-1)+'"; Cancel kept the screen, OK cleared the session';
});

await check(15,'Copy complete recipe gives full, readable plain text',async()=>{
 const {context,page}=await fresh({permissions:['clipboard-read','clipboard-write']});await openCard(page,ENCH);await toSteps(page);const {of}=await stepAt(page);
 for(let i=0;i<of;i++){await primary(page).click();await settle(page);}
 await page.getByRole('button',{name:'Copy complete recipe'}).click();await settle(page);
 const text=await page.evaluate(()=>navigator.clipboard.readText()),status=(await page.locator('.cook-copy-status').textContent()).trim();
 for(const part of [ENCH,'INGREDIENTS','STEPS','1. Heat the oven','12. Add the toppings','16 oz — Force of Nature','Kitchen note:'])assert.ok(text.includes(part),'copied text has '+part);
 assert.ok(!/[{}]/.test(text),'no raw tokens');
 await writeFile(out+'/copied-enchiladas.txt',text);
 await context.close();return 'status "'+status+'"; '+text.split('\n').length+' lines with name, ingredients, all '+of+' numbered steps and Kitchen notes; saved to copied-enchiladas.txt';
});

await check(16,'Tapping "simmer" and "fold" shows a definition and steps, then returns to the same place',async()=>{
 const {context,page}=await fresh(),seen=[];
 for(const [name,word] of [[CHILI,'simmer'],[SKILLET,'fold']]){
  await openCard(page,name);await toSteps(page);const {of}=await stepAt(page);let found=false;
  for(let i=1;i<=of&&!found;i++){
   const term=page.locator('.cook-step-text button.cook-term',{hasText:new RegExp('^'+word,'i')});
   if(await term.count()){
    const at=await stepAt(page);await term.first().click();await page.locator('#cook-sheet[open]').waitFor();
    const title=(await page.locator('#cook-sheet-body h2').first().textContent()).trim(),text=await page.locator('#cook-sheet-body').textContent();
    assert.match(title,new RegExp(word,'i'));assert.ok(/How/i.test(text)&&text.length>120,'definition and steps shown');
    await page.getByRole('button',{name:'Back to the step'}).click();await page.locator('#cook-sheet:not([open])').waitFor({state:'attached'});
    assert.deepEqual(await stepAt(page),at);const focused=await page.evaluate(()=>document.activeElement?.className);assert.match(focused,/cook-term/);
    seen.push('"'+word+'" on '+name.split(' ').slice(0,3).join(' ')+' step '+at.i+' → sheet "'+title+'" → back to step '+at.i);found=true;
   }else if(i<of){await primary(page).click();await settle(page);}
  }
  assert.ok(found,word+' is linked somewhere in '+name);await closeCard(page);
 }
 await context.close();return seen.join('; ');
});

await check(17,'No false term links ("brown sugar")',async()=>{
 const {context,page}=await fresh(),links=[];
 await openCard(page,COOK);await toSteps(page);const {of}=await stepAt(page);
 for(let i=1;i<=of;i++){links.push(...await page.locator('.cook-step-text button.cook-term').allTextContents());if(i<of){await primary(page).click();await settle(page);}}
 assert.ok(!links.some(l=>/brown/i.test(l)),'brown sugar not linked: '+links);
 await closeCard(page);await openCard(page,ENCH);await toStep(page,4);const beef=await page.locator('.cook-step-text button.cook-term').allTextContents();
 assert.ok(!beef.some(l=>/blend/i.test(l)),'Ancestral Blend not linked as blend');
 await context.close();return 'cookie steps link only ['+links.join(', ')+'] (no "brown" in "brown sugar"); enchilada step 4 links ['+beef.join(', ')+'] (no "Blend")';
});

await check(18,'No overflow or clipped controls at 320, 375, 390, 430, 820, 1280 px',async()=>{
 const seen=[];
 for(const width of [320,375,390,430,820,1280]){
  const {context,page}=await fresh({width});
  for(const name of [CARN,COOK,VIDEO]){
   await openCard(page,name);await layout(page,name+' overview '+width);
   await primary(page).click();await settle(page);await layout(page,name+' next '+width);
   await toSteps(page);await layout(page,name+' step 1 '+width);
   const {of}=await stepAt(page);for(let i=1;i<of;i++){await primary(page).click();await settle(page);await layout(page,name+' step '+(i+1)+' '+width);}
   if(width===390||width===1280)await page.screenshot({path:out+'/'+name.split(' ')[0].toLowerCase()+'-last-step-'+width+'.png'});
   await closeCard(page);
  }
  await context.close();seen.push(width);
 }
 return 'carnitas, cookies and a no-amounts Saved Video, every view and step, clean at '+seen.join(', ')+' px (the enchiladas walk at the same widths is tests/cook-mode-browser.mjs)';
});

await check(19,'A pre-sprint backup imports; lists, pantry, planner, edited recipes and Family checklists are unchanged',async()=>{
 const raw=await readFile(new URL('./fixtures/backup-2026-12-14-pre-guided-cards.json',import.meta.url),'utf8'),fixture=JSON.parse(raw);
 const {context,page}=await fresh({data:raw});
 assert.match(await page.locator('#status').textContent(),/Backup restored/);
 const s=await readState(page);
 for(const key of ['lists','templates','pantry','planner','familyChecklists','meals','trips','receiptBatches','budgets','orders','categoryMemory','receipts','catalog'])assert.deepEqual(s[key],fixture[key],key);
 for(const r of fixture.recipes)assert.deepEqual(s.recipes.find(x=>x.id===r.id),r,r.id);
 const edited=s.recipes.find(r=>/Added on my phone/.test(r.notes||''));assert.ok(edited);
 await openCard(page,edited.name);const notice=await page.locator('#cook-body .cook-note').allTextContents();
 await context.close();return 'imported; 13 data sections and all '+fixture.recipes.length+' recipes identical to the file; Family checklists '+JSON.stringify(s.familyChecklists)+'; the edited "'+edited.name+'" opens its card'+(notice.length?' with "'+notice.join(' ')+'"':'');
});

await check(20,'Cooking works offline after the recipe has been opened once online',async()=>{
 const {context,page}=await fresh();await openCard(page,ENCH);await closeCard(page);
 await reload(page);await context.setOffline(true);await reload(page);
 await openCard(page,ENCH);await toStep(page,3);await page.getByRole('button',{name:/^Start timer/}).click();await toStep(page,4);
 const at=await stepAt(page);await page.locator('.cook-step-text button.cook-term').first().click();await page.locator('#cook-sheet[open]').waitFor();await page.getByRole('button',{name:'Back to the step'}).click();
 await context.setOffline(false);await context.close();return 'offline reload, opened the card, ran to step '+at.i+' of '+at.of+' with a timer and a term sheet';
});

// The site's own modules, loaded inside the page, so checks 21–22 read exactly what the served site ships.
const siteData=async page=>{const d=await page.evaluate(async()=>{
 const mods=await Promise.all(['starter','healthy','aip','facebook','family'].map(n=>import('./'+n+'-recipes.js')));
 const g=await import('./guide-model.js'),p=await import('./photo-credits.js');
 const family=new Set(Object.values(mods[4]).filter(Array.isArray).flat().map(r=>r.id));
 const recipes=mods.flatMap(m=>Object.values(m).filter(Array.isArray).flat().filter(r=>r&&r.id)).map(r=>{const guide=g.guideFor(r);return {id:r.id,name:r.name,family:family.has(r.id),kind:guide.kind,steps:g.applyChoices(guide,g.defaultChoices(guide)).steps.length};});
 const credit=e=>p.creditLine(e),entries=[...Object.entries(p.HERO_PHOTOS).map(([k,e])=>({kind:'hero',key:k,file:e.file,credit:credit(e),shows:e.shows,how:e.kind})),...Object.entries(p.TECHNIQUE_PHOTOS).map(([k,e])=>({kind:'technique',key:k,file:e.file,credit:credit(e),shows:e.shows,how:e.kind}))];
 return {recipes,entries,steps:p.STEP_PHOTOS,terms:p.TERM_PHOTOS};
});for(const r of d.recipes)if(r.family)FAMILY.add(r.name);return d;};

await check(21,'All 125 recipes open with an authored guide and the four data checks pass',async()=>{
 const {dataProblems}=await import('./guide-checks.mjs'),{GUIDES}=await import('../guides/index.js');
 const {context,page}=await fresh({width:1280}),{recipes}=await siteData(page);
 assert.equal(recipes.length,125,'recipe count');
 const notAuthored=recipes.filter(r=>r.kind!=='authored').map(r=>r.id);assert.deepEqual(notAuthored,[],'served guides that are not authored');
 const mods=await Promise.all(['starter','healthy','aip','facebook','family'].map(n=>import('../'+n+'-recipes.js'))),local=mods.flatMap(m=>Object.values(m).filter(Array.isArray).flat().filter(r=>r&&r.id));
 const problems=local.flatMap(r=>dataProblems(r,GUIDES[r.id]).map(p=>r.id+': '+p));assert.deepEqual(problems,[],'data checks');
 const wrong=[];
 for(const r of recipes){await openCard(page,r.name);await toSteps(page);const {of}=await stepAt(page);if(of!==r.steps)wrong.push(r.name+' shows '+of+' steps, guide has '+r.steps);await closeCard(page);}
 assert.deepEqual(wrong,[],'step counts on screen');
 await context.close();return recipes.length+' served recipes use their authored guide; each card opened and showed the authored step count; hash, shares, numbers, timers and coverage checks: 0 problems';
});

await check(22,'Every large photo has passed the accuracy check, loads, and has a credit; none is mismatched',async()=>{
 const reviewed=JSON.parse(await readFile(new URL('./fixtures/photo-review.json',import.meta.url),'utf8'));
 const {context,page}=await fresh({width:1280}),{recipes,entries,steps,terms}=await siteData(page);
 const unreviewed=entries.filter(e=>!reviewed[e.kind]?.[e.key]).map(e=>e.kind+' '+e.key);assert.deepEqual(unreviewed,[],'photos without a recorded accuracy check');
 const loads=await page.evaluate(files=>Promise.all(files.map(f=>new Promise(ok=>{const i=new Image();i.onload=()=>ok({f,w:i.naturalWidth,h:i.naturalHeight});i.onerror=()=>ok({f,w:0,h:0});i.src=f;}))),entries.map(e=>e.file));
 const broken=loads.filter(l=>!l.w).map(l=>l.f);assert.deepEqual(broken,[],'photos that do not load');
 const sizes=loads.filter((l,i)=>entries[i].kind==='hero'?l.w!==1200||l.h!==900:l.w!==900||l.h!==675).map(l=>l.f+' '+l.w+'×'+l.h);assert.deepEqual(sizes,[],'photo sizes');
 const noCredit=entries.filter(e=>!e.credit||!e.shows||!['stock','generated'].includes(e.how)).map(e=>e.key);assert.deepEqual(noCredit,[],'entries without credit, description or kind');
 const slugs=new Set(entries.filter(e=>e.kind==='technique').map(e=>e.key)),dangling=[...Object.entries(steps),...Object.entries(terms)].filter(([,s])=>!slugs.has(s)).map(([k])=>k);assert.deepEqual(dangling,[],'step or term pointing at no photo');
 const mismatched=[];let shown=0;
 for(const e of entries.filter(e=>e.kind==='hero')){
  const r=recipes.find(x=>x.id===e.key);if(!r){mismatched.push(e.key+' is no recipe');continue;}
  let img,cap;
  if(r.family){await openCard(page,r.name);img=page.locator('#cook-body .cook-photo:not(.cook-photo-card) img').first();cap=page.locator('#cook-body .cook-photo .cook-credit').first();}
  else{await page.locator('#tab-meals').click();await page.locator('#recipe-search').fill(r.name);await page.getByRole('button',{name:'View recipe '+r.name,exact:true}).first().click();img=page.locator('#recipe-dialog-content img.recipe-photo-img');cap=page.locator('#recipe-dialog-content .photo-credit');}
  await img.waitFor();await page.waitForFunction(el=>el.complete&&el.naturalWidth>0,await img.elementHandle());
  const src=await img.getAttribute('src'),text=(await cap.textContent()).trim();
  if(!src.endsWith(e.file.split('/').pop()))mismatched.push(r.name+' shows '+src);
  if(!text.startsWith(e.credit.replace(/\.$/,'')))mismatched.push(r.name+' credit "'+text+'" ≠ "'+e.credit+'"');
  if(r.family)await closeCard(page);else{await page.locator('#recipe-dialog-close').click();await settle(page);}
  shown++;
 }
 assert.deepEqual(mismatched,[],'hero photos on screen');
 await context.close();
 const hero=entries.filter(e=>e.kind==='hero'),gen=hero.filter(e=>e.how==='generated').length;
 return entries.length+' photos load at full size with credits ('+hero.length+' heroes, '+(entries.length-hero.length)+' technique); every one is in the accuracy review; '+shown+' heroes opened on their own recipe with their own credit; '+Object.keys(steps).length+' steps and '+Object.keys(terms).length+' terms point at real photos; '+gen+' generated, '+(125-hero.length)+' recipes without a photo';
});
}finally{
 const passed=results.filter(r=>r.pass).length;
 const report={url:base,syntheticDataOnly:true,date:new Date().toISOString(),passed,total:results.length,results,errors};
 await writeFile(out+'/report.json',JSON.stringify(report,null,2));console.log(JSON.stringify({passed,total:results.length,failed:results.filter(r=>!r.pass).map(r=>r.n)}));await browser.close();
 if(passed!==results.length)process.exitCode=1;
}
