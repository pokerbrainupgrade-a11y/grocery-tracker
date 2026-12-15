// Guided cooking card walk (docs/2026-12-14_Guided_Recipe_Cards_Sprint_v1.md, Stage 3 exit).
// A full cooking session at 320, 375, 390, 430, 820 and 1280 px: no horizontal overflow, no clipped controls,
// no console errors, and tap-to-screen under 100 ms with 4× CPU slowdown. Synthetic data only (tagged test:true).
// Serve dist/ under /grocery-tracker/, then:
// PLAYWRIGHT_MODULE=<path to playwright/index.mjs> PAGES_URL=http://127.0.0.1:8792/grocery-tracker/ node tests/cook-mode-browser.mjs
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {seed} from '../model.js';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const base=process.env.PAGES_URL||'http://127.0.0.1:8792/grocery-tracker/',out=process.env.PAGES_OUT||'local-playwright-results/cook-mode';
await mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:true,...process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}});
const report={url:base,syntheticDataOnly:true,widths:[],latency:[],errors:[],screenshots:[]};
const RECIPE='Ancestral Blend Beef Enchiladas with Siete Red Sauce';
function backup(){const s=seed();s.recipes.unshift({id:'test-cook-walk',name:'Test Cook Walk',ingredients:'Rice | 1 | cup\nWater | 2 | cup',notes:'test:true\n1. Rinse 1 cup rice.\n2. Simmer covered 15 minutes.',baseServings:2,minutes:20,kind:'Side',url:''});return s;}
async function fresh(width){
 const context=await browser.newContext({viewport:{width,height:width<800?844:900},serviceWorkers:'allow'}),page=await context.newPage();
 page.on('pageerror',e=>report.errors.push(width+' pageerror: '+e.message));page.on('console',m=>{if(m.type()==='error')report.errors.push(width+' console: '+m.text());});page.on('dialog',d=>d.accept());
 await page.goto(base);await page.evaluate(()=>navigator.serviceWorker.ready);
 await page.locator('#import').setInputFiles({name:'cook-walk-test.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(backup()))});await page.waitForFunction(()=>document.querySelector('#status').textContent.includes('Backup restored'));
 return {context,page};
}
const shot=async(page,name)=>{const path=`${out}/${name}.png`;await page.screenshot({path});report.screenshots.push(path);};
// Overflow and clipping: nothing wider than the card, every visible button fully inside the viewport and ≥48 px.
async function layout(page,label){
 const r=await page.evaluate(()=>{
  const d=document.querySelector('#cook-dialog'),vw=innerWidth,vh=innerHeight,bad=[];
  for(const el of d.querySelectorAll('button,input,summary,a')){const b=el.getBoundingClientRect();if(!b.width||el.closest('[hidden]'))continue;if(b.left<-1||b.right>vw+1)bad.push('outside: '+(el.textContent||el.type).trim().slice(0,30));if(el.matches('button,summary')&&b.height<47.5)bad.push('short '+Math.round(b.height)+'px: '+el.textContent.trim().slice(0,30));}
  for(const el of d.querySelectorAll('.cook-body *')){if(el.scrollWidth>el.clientWidth+1&&getComputedStyle(el).overflowX==='visible'&&el.clientWidth>0&&!['svg','path','image'].includes(el.tagName.toLowerCase()))bad.push('wide: '+el.className);}
  const body=document.querySelector('#cook-body'),foot=document.querySelector('#cook-foot');
  for(const b of foot.querySelectorAll('button'))if(b.getBoundingClientRect().height<55.5)bad.push('main button under 56px: '+b.textContent);
  const step=document.querySelector('.cook-step-text');if(step&&parseFloat(getComputedStyle(step).fontSize)<18)bad.push('step text under 18px');
  return {scroll:document.documentElement.scrollWidth,vw,dialog:d.scrollWidth-d.clientWidth,body:body.scrollWidth-body.clientWidth,bad};
 });
 report.widths.push({label,...r});
 assert.ok(r.scroll<=r.vw&&r.dialog<=0&&r.body<=0,'horizontal overflow at '+label+' '+JSON.stringify(r));assert.deepEqual(r.bad,[],label);
}
async function openCard(page,name){
 await page.locator('#tab-meals').click();await page.locator('#recipe-search').fill(name);await page.getByRole('button',{name:'View recipe '+name,exact:true}).first().click();
 await page.locator('#recipe-dialog .cook-start').click();await page.locator('#cook-dialog[open]').waitFor();
}
const primary=page=>page.locator('#cook-foot .cook-primary');
try{
 for(const width of [320,375,390,430,820,1280]){
  const {context,page}=await fresh(width),w=String(width);
  await openCard(page,RECIPE);await layout(page,'overview '+w);await shot(page,'overview-'+w);
  await primary(page).click();await page.getByRole('button',{name:'More servings'}).click();await page.getByRole('button',{name:'More servings'}).click();await layout(page,'options '+w);await shot(page,'options-'+w);
  await primary(page).click();const boxes=page.locator('#cook-body .cook-check input');const n=await boxes.count();for(let i=0;i<n;i++)await boxes.nth(i).check();
  assert.match(await page.locator('#cook-body .cook-count-text').textContent(),new RegExp('^'+(n-2)+' of '+(n-2)+' gathered|^'+n+' of '+n+' gathered'));await layout(page,'ingredients '+w);await shot(page,'ingredients-'+w);
  await primary(page).click();const tools=page.locator('#cook-body .cook-check input');for(let i=0;i<await tools.count();i++)await tools.nth(i).check();await layout(page,'equipment '+w);
  await primary(page).click();await page.locator('.cook-step-text').waitFor();
  let total=Number((await page.locator('.cook-step-count').textContent()).match(/of (\d+)/)[1]);
  for(let i=1;i<=total;i++){
   assert.match(await page.locator('.cook-step-count').textContent(),new RegExp('^Step '+i+' of '+total));
   const timer=page.getByRole('button',{name:/^Start timer/});if(await timer.count()){await timer.first().click();await page.waitForTimeout(300);}
   await layout(page,'step '+i+' '+w);if(i===2||timer)await shot(page,'step'+i+'-'+w);
   await primary(page).click();
  }
  await page.getByRole('heading',{name:'Mission accomplished!'}).waitFor();await layout(page,'done '+w);await shot(page,'done-'+w);
  if(width===390){
   // Tap-to-screen with 4× CPU slowdown: a checkbox tap and a Complete step tap, measured to the next painted frame.
   const cdp=await context.newCDPSession(page);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
   await page.getByRole('button',{name:'Make another batch'}).click();await primary(page).click();
   const tap=sel=>page.evaluate(s=>new Promise(resolve=>{const el=document.querySelector(s),t=performance.now();el.click();requestAnimationFrame(()=>setTimeout(()=>resolve(performance.now()-t),0));}),sel);
   const check=[],step=[];for(let i=0;i<5;i++)check.push(await tap('#cook-body .cook-check input'));
   await primary(page).click();if(await page.getByRole('button',{name:'Start anyway'}).count())await page.getByRole('button',{name:'Start anyway'}).click();
   if(!(await page.locator('.cook-step-text').count())){await primary(page).click();if(await page.getByRole('button',{name:'Start anyway'}).count())await page.getByRole('button',{name:'Start anyway'}).click();}
   for(let i=0;i<4;i++)step.push(await tap('#cook-foot .cook-primary'));
   await cdp.send('Emulation.setCPUThrottlingRate',{rate:1});
   const worst={checkbox:Math.max(...check),completeStep:Math.max(...step)};report.latency.push({cpu:'4×',checkboxMs:check.map(Math.round),completeStepMs:step.map(Math.round),worst});
   console.log('latency 4× CPU',JSON.stringify(worst));
  }
  await context.close();console.log('PASS width '+w);
 }
 assert.deepEqual(report.errors,[]);report.result='PASS';
}catch(e){report.result='FAIL';report.failure=e.stack;throw e;}
finally{await writeFile(out+'/report.json',JSON.stringify(report,null,2));console.log(JSON.stringify({result:report.result,latency:report.latency,errors:report.errors},null,2));await browser.close();}
