// Codex review of the Pantry Math branch (2026-12-03, base e61d268): one P1 and four P2 findings, each pinned here.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {IDBFactory} from 'fake-indexeddb';
import {seed,validate,add} from '../model.js';
import {ensurePlanner,phoenixDate,generateWeek,collectNeeds,estimatePlan} from '../planner-engine.js';
import {updateStock,setPackageSize,productFor} from '../inventory-model.js';
import {addRecipeIngredients,refreshRecipeLines,coveredLine,ownsRecipeAmount} from '../recipe-model.js';
import {savePlan,linkPlan} from '../planner-integration.js';
import {openLocalStore} from '../local-storage.js';
import {documentFixture} from './dom-fixture.mjs';
const memory=()=>{const values=new Map();return {getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)};};
const blank=()=>{const s=seed();s.lists={Costco:[],Sprouts:[]};ensurePlanner(s);return s;};
let n=0;const id=()=>'rf-'+n++;
const recipe=(name,ingredients)=>({id:'rf-'+name.toLowerCase().replace(/\W+/g,'-'),name,ingredients,baseServings:2,url:'',notes:'',kind:'Dinner'});
async function boot(s,suffix){
 const html=await readFile(new URL('../index.html',import.meta.url),'utf8'),storage=memory(),factory=new IDBFactory();
 const db=await openLocalStore(factory);await db.put('snapshot',{state:s,migration:'complete',connected:false});
 const globals={document:globalThis.document,window:globalThis.window,navigator:Object.getOwnPropertyDescriptor(globalThis,'navigator'),localStorage:globalThis.localStorage,indexedDB:globalThis.indexedDB};
 globalThis.document=documentFixture(html);globalThis.window={addEventListener(){}};Object.defineProperty(globalThis,'navigator',{value:{},configurable:true});globalThis.localStorage=storage;globalThis.indexedDB=factory;
 const app=await import('../app.js?test=review-'+suffix);await app.flushStorage();
 return {app,doc:globalThis.document,restore(){globalThis.document=globals.document;globalThis.window=globals.window;globalThis.localStorage=globals.localStorage;globalThis.indexedDB=globals.indexedDB;if(globals.navigator)Object.defineProperty(globalThis,'navigator',globals.navigator);else delete globalThis.navigator;db.close();}};
}

// P1. Failure caught: the weekly planner subtracting the same pantry stock a second time from an already-net recipe line.
test('P1 · a linked weekly plan reads a recipe line\'s gross need, so pantry stock is subtracted once, not twice',()=>{
 const s=blank();s.recipes=Array.from({length:5},(_,i)=>({id:'wk-'+i,name:'Week dinner '+i,ingredients:'Oats | 1 | lb',baseServings:2,url:'',notes:'',kind:'Dinner'}));s.planner.settings.leftoverMeals=0;
 s.planner.prices.push({id:'oats-price',name:'Oats',store:'Costco',size:1,unit:'lb',cents:300,updated:phoenixDate(),source:'verified'},{id:'rice-price',name:'Rice',store:'Costco',size:1,unit:'lb',cents:200,updated:phoenixDate(),source:'verified'});
 updateStock(s,{name:'Rice',amount:1,unit:'lb',store:'Costco'});addRecipeIngredients(s,recipe('Rice bowl','Rice | 2 | lb'),1,id,'Costco');
 const rice=s.lists.Costco.find(i=>i.name==='Rice');assert.equal(rice.amount,1,'the recipe line itself is net: 2 − 1');
 const plan=generateWeek(s,{week:'2026-12-07',tripDate:'2026-12-09',seed:'review'});savePlan(s,plan);linkPlan(s,plan.id);
 const needs=collectNeeds(s,s.planner.plans[0]).rows.filter(r=>r.name==='Rice');assert.deepEqual(needs.map(r=>[r.amount,r.unit,r.source]),[[2,'lb','manual']],'gross need, not the net line amount');
 const line=estimatePlan(s,s.planner.plans[0]).lines.find(l=>l.name==='Rice');assert.match(line.calculation,/2 manual − 1 owned = 1 lb to buy/);assert.equal(line.packages,1);
 // A hand-edited recipe line and a manual line still contribute the number Q typed.
 rice.amount=5;rice.quantity='5 lb';assert.equal(collectNeeds(s,s.planner.plans[0]).rows.find(r=>r.name==='Rice').amount,5);validate(s);
});
// P2. Failure caught: "Edit quantity" throwing before it prefilled the form (packageFields was out of scope).
test('P2 · Edit quantity on a stock row prefills the amount, unit and saved package size without throwing',async()=>{
 const s=blank();updateStock(s,{name:'Rice',amount:1.5,unit:'bag',store:'Costco'});setPackageSize(s,productFor(s,'Rice').id,{unit:'bag',amount:25,to:'lb'});
 const {app,doc,restore}=await boot(s,'edit');try{
  const $=id=>doc.getElementById(id);$('tab-pantry').click();const row=$('inventory-stock-list').children.find(c=>c.textContent.includes('Rice'));
  row.querySelectorAll('button').find(b=>b.textContent==='Edit quantity').click();
  assert.equal($('stock-name').value,'Rice');assert.equal($('stock-amount').value,'1½');assert.equal($('stock-unit').value,'bag');assert.equal($('stock-package-of').textContent,'1 bag =');assert.equal($('stock-package-amount').value,'25');assert.equal($('stock-package-unit').value,'lb');assert.equal($('stock-package-clear').hidden,false);assert.equal($('stock-fractions').hidden,false);assert.equal(doc.activeElement,$('stock-amount'));
  $('stock-form').querySelectorAll('button').find(b=>b.textContent==='New product').click();assert.equal($('stock-name').value,'');assert.equal($('stock-package-amount').value,'');
 }finally{restore();}
});
// P2. Failure caught: a manual line whose quantity coincidentally equals the new recipe need being rewritten by the math.
test('P2 · a manual line that happens to equal the recipe need keeps its number (rule D); only recipe-created lines follow the math',()=>{
 const s=blank();updateStock(s,{name:'Rice',amount:1,unit:'lb',store:'Costco'});s.store='Costco';const manual=add(s,{name:'Rice',amount:2,unit:'lb'},id());assert.equal(manual.quantity,'2 lb');
 const result=addRecipeIngredients(s,recipe('Rice bowl','Rice | 2 | lb'),1,id,'Costco');assert.equal(result.existing,1);
 assert.equal(manual.amount,2);assert.equal(manual.quantity,'2 lb');assert.equal(manual.recipeOrigin,undefined);assert.equal(ownsRecipeAmount(manual),false);assert.equal(manual.recipeStock.buy,'1 lb');
 refreshRecipeLines(s);assert.equal(manual.amount,2);updateStock(s,{name:'Rice',amount:3,unit:'lb',store:'Costco'});refreshRecipeLines(s);assert.equal(manual.amount,2);assert.equal(coveredLine(manual),false);
 // Lines from before 2026-12-03 (recipeAmounts, no recipeOrigin) are adopted once when their quantity is still the old buttons' number.
 const legacy={...add(s,{name:'Beans',amount:2,unit:'can'},id()),recipeAmounts:{'recipe:old':[{amount:2,unit:'can'}]},recipeRequired:'2 can'};s.lists.Costco[s.lists.Costco.length-1]=legacy;
 refreshRecipeLines(s);assert.equal(legacy.recipeOrigin,true);updateStock(s,{name:'Beans',amount:2,unit:'can',store:'Costco'});refreshRecipeLines(s);assert.ok(coveredLine(legacy));validate(s);
});
// P2. Failure caught: a line still hidden under "Covered by your pantry" after its stock expired while the app was closed.
test('P2 · recipe lines recalculate when the app opens and after a backup import, not only on the next edit',async()=>{
 const s=blank();updateStock(s,{name:'Rice',amount:2,unit:'lb',store:'Costco',expiry:'2027-01-01'});addRecipeIngredients(s,recipe('Rice bowl','Rice | 2 | lb'),1,id,'Costco');
 assert.ok(coveredLine(s.lists.Costco.find(i=>i.name==='Rice')));
 // The stock expires while the app is closed: the saved snapshot still shows the line covered.
 s.pantry[0].expiry='2020-01-01';s.planner.inventoryEvents.forEach(e=>e.lines.forEach(l=>{l.expiry='2020-01-01';}));validate(s);
 const {app,doc,restore}=await boot(s,'open');try{
  const opened=app.currentState(),rice=opened.lists.Costco.find(i=>i.name==='Rice');assert.equal(coveredLine(rice),false);assert.equal(rice.quantity,'2 lb');assert.equal(rice.recipeStock.have,'0');
  doc.getElementById('tab-list').click();assert.match(doc.getElementById('items').textContent,/Rice.*2 lb/s);assert.equal(doc.getElementById('covered-section').hidden,true);
 }finally{restore();}
});
// P2. Failure caught: the Details dialog refusing to save a covered line's notes because the amount field demanded at least 0.01.
test('P2 · Details on a covered line opens with a minimum of 0 so notes save without inventing a purchase',async()=>{
 const s=blank();updateStock(s,{name:'Rice',amount:2,unit:'lb',store:'Costco'});addRecipeIngredients(s,recipe('Rice bowl','Rice | 2 | lb'),1,id,'Costco');s.store='Costco';
 const {app,doc,restore}=await boot(s,'details');try{
  const $=id=>doc.getElementById(id);$('tab-list').click();$('covered-items').querySelector('button').click();assert.equal($('edit-dialog').open,true);assert.equal($('edit-amount').min,'0');assert.equal($('edit-amount').value,0);
  $('edit-notes').value='Keep two bags';$('edit-form').dispatch('submit');await app.flushStorage();const rice=app.currentState().lists.Costco.find(i=>i.name==='Rice');assert.equal(rice.notes,'Keep two bags');assert.equal(rice.amount,0);assert.ok(coveredLine(rice));
  // A normal line keeps the old minimum.
  add(s,{name:'Milk',amount:1,unit:'each'},id());$('name').value='Milk';$('quantity').value='1';$('add-form').dispatch('submit');await app.flushStorage();$('items').querySelectorAll('button').find(b=>b.attrs['aria-label']==='Edit Milk').click();assert.equal($('edit-amount').min,'.01');
 }finally{restore();}
});

// Second Codex pass (base 4478ae8): four P2 findings on the P1 fix, pinned here.
test('P2 pass 2 · the planner keeps unspecified amounts flagged, mixed measures flagged, and pack prices converted for recipe lines',()=>{
 const s=blank();s.recipes=Array.from({length:5},(_,i)=>({id:'wk2-'+i,name:'Week dinner '+i,ingredients:'Oats | 1 | lb',baseServings:2,url:'',notes:'',kind:'Dinner'}));s.planner.settings.leftoverMeals=0;
 s.planner.prices.push({id:'oats-price',name:'Oats',store:'Costco',size:1,unit:'lb',cents:300,updated:phoenixDate(),source:'verified'},{id:'cc-price',name:'Cream cheese',store:'Costco',size:8,unit:'oz',cents:200,updated:phoenixDate(),source:'verified'},{id:'rice-price',name:'Rice',store:'Costco',size:1,unit:'lb',cents:200,updated:phoenixDate(),source:'verified'});
 addRecipeIngredients(s,recipe('Cheesecake','Cream cheese | 4 | pack\nSalt | taste | to taste'),1,id,'Costco');addRecipeIngredients(s,recipe('Rice pilaf','Rice | 2 | lb'),1,id,'Costco');addRecipeIngredients(s,recipe('Rice pudding','Rice | 3 | cup'),1,id,'Costco');
 const plan=generateWeek(s,{week:'2026-12-07',tripDate:'2026-12-09',seed:'review2'});savePlan(s,plan);linkPlan(s,plan.id);
 const e=estimatePlan(s,s.planner.plans[0]),rows=collectNeeds(s,s.planner.plans[0]).rows;
 assert.equal(rows.filter(r=>r.name==='Salt').length,1,'an unspecified amount is still a requirement');assert.ok(e.issues.some(i=>/Missing quantity for Salt/.test(i)),e.issues.join(' '));assert.equal(e.complete,false);
 const cheese=e.lines.find(l=>l.name==='Cream cheese');assert.equal(cheese.packages,4);assert.equal(cheese.cents,800,'4 packs × $2 through the saved package size');
 assert.equal(rows.filter(r=>r.name==='Rice').length,1,'mixed measures stay one flagged row, never two rows sharing a ref');assert.ok(e.issues.some(i=>/Missing quantity for Rice/.test(i)));
 const refs=rows.filter(r=>r.ref).map(r=>r.ref);assert.equal(new Set(refs).size,refs.length,'no duplicate manual refs');validate(s);
});
test('P2 pass 2 · a pre-release line with recipeStock but no recipeOrigin is adopted by its recipe note and recalculates; a manual line is not',()=>{
 const s=blank();updateStock(s,{name:'Rice',amount:1,unit:'lb',store:'Costco'});addRecipeIngredients(s,recipe('Rice bowl','Rice | 2 | lb'),1,id,'Costco');
 const rice=s.lists.Costco.find(i=>i.name==='Rice');assert.equal(rice.quantity,'1 lb');delete rice.recipeOrigin;validate(s);
 updateStock(s,{name:'Rice',amount:0,unit:'lb',store:'Costco'});refreshRecipeLines(s);assert.equal(rice.quantity,'2 lb','stock gone: the need comes back');assert.equal(rice.recipeOrigin,true);
 const m=blank();updateStock(m,{name:'Rice',amount:1,unit:'lb',store:'Costco'});m.store='Costco';const manual=add(m,{name:'Rice',amount:1,unit:'lb',notes:'My own note'},id());addRecipeIngredients(m,recipe('Rice bowl','Rice | 2 | lb'),1,id,'Costco');
 assert.equal(manual.quantity,'1 lb');assert.equal(manual.recipeStock.buy,'1 lb','the coincidence case');updateStock(m,{name:'Rice',amount:0,unit:'lb',store:'Costco'});refreshRecipeLines(m);assert.equal(manual.quantity,'1 lb','a manual line never follows the math');assert.equal(manual.recipeOrigin,undefined);
});

// Third Codex pass (base 79d65f2): two P2 findings, pinned here.
test('P2 pass 3 · a mixed-measure recipe line partly covered by stock is flagged in the planner, not subtracted again',()=>{
 const s=blank();s.recipes=Array.from({length:5},(_,i)=>({id:'wk3-'+i,name:'Week dinner '+i,ingredients:'Oats | 1 | lb',baseServings:2,url:'',notes:'',kind:'Dinner'}));s.planner.settings.leftoverMeals=0;
 s.planner.prices.push({id:'oats-price',name:'Oats',store:'Costco',size:1,unit:'lb',cents:300,updated:phoenixDate(),source:'verified'},{id:'rice-price',name:'Rice',store:'Costco',size:1,unit:'cup',cents:100,updated:phoenixDate(),source:'verified'});
 updateStock(s,{name:'Rice',amount:2,unit:'lb',store:'Costco'});addRecipeIngredients(s,recipe('Rice pilaf','Rice | 2 | lb'),1,id,'Costco');addRecipeIngredients(s,recipe('Rice pudding','Rice | 3 | cup'),1,id,'Costco');
 const rice=s.lists.Costco.find(i=>i.name==='Rice');assert.equal(rice.quantity,'3 cup','the pounds are covered, the cups are not');
 const plan=generateWeek(s,{week:'2026-12-07',tripDate:'2026-12-09',seed:'review3'});savePlan(s,plan);linkPlan(s,plan.id);
 const e=estimatePlan(s,s.planner.plans[0]);assert.equal(e.complete,false);assert.ok(e.issues.some(i=>/Missing quantity for Rice/.test(i)),e.issues.join(' '));assert.ok(!e.lines.some(l=>l.name==='Rice'&&l.cents>0&&l.complete),'never priced from an already-net amount');
});
test('P2 pass 3 · a manual line whose note starts with "For " is not adopted as a recipe line',()=>{
 const m=blank();updateStock(m,{name:'Rice',amount:1,unit:'lb',store:'Costco'});m.store='Costco';const manual=add(m,{name:'Rice',amount:1,unit:'lb',notes:'For dinner'},id());addRecipeIngredients(m,recipe('Rice bowl','Rice | 2 | lb'),1,id,'Costco');
 assert.equal(manual.recipeStock.buy,'1 lb');updateStock(m,{name:'Rice',amount:0,unit:'lb',store:'Costco'});refreshRecipeLines(m);assert.equal(manual.quantity,'1 lb');assert.equal(manual.recipeOrigin,undefined);
 const note=m.lists.Costco.find(i=>i.name==='Rice').notes;assert.equal(note,'For dinner');
});
