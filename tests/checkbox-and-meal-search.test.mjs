import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {IDBFactory} from 'fake-indexeddb';
import {seed,item,save,validate} from '../model.js';
import {openLocalStore} from '../local-storage.js';
import {documentFixture} from './dom-fixture.mjs';
import {plannerFixture,testPlanOptions} from './planner-fixture.mjs';
import {generateWeek,searchMeals,eligibleRecipes,allRecipes,weekStart,ensurePlanner} from '../planner-engine.js';
import {savePlan,linkPlan,replaceMeal,setPickedUp,recordPurchase,refreshGroceries} from '../planner-integration.js';

const memory=()=>{const values=new Map();return {getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)};};
async function withApp(s,name,run){
 const html=await readFile(new URL('../index.html',import.meta.url),'utf8'),storage=memory(),factory=new IDBFactory();save(storage,s);
 const db=await openLocalStore(factory);await db.put('snapshot',{state:s,migration:'complete',connected:false});
 const old={document:globalThis.document,window:globalThis.window,navigator:Object.getOwnPropertyDescriptor(globalThis,'navigator'),localStorage:globalThis.localStorage,indexedDB:globalThis.indexedDB,confirm:globalThis.confirm};
 try{
  globalThis.document=documentFixture(html);globalThis.window={addEventListener(){}};globalThis.confirm=()=>true;Object.defineProperty(globalThis,'navigator',{value:{},configurable:true});globalThis.localStorage=storage;globalThis.indexedDB=factory;
  const app=await import('../app.js?test='+name);await app.flushStorage();
  await run(globalThis.document,async()=>{await app.flushStorage();return app.currentState();});
 }finally{for(const k of ['document','window','localStorage','indexedDB','confirm'])globalThis[k]=old[k];if(old.navigator)Object.defineProperty(globalThis,'navigator',old.navigator);else delete globalThis.navigator;}
}
// A linked week whose salt has no amount, plus hand-added onions in both stores that the planner merges.
function linkedWeek(){
 const s=plannerFixture();savePlan(s,generateWeek(s,testPlanOptions));const plan=s.planner.plans[0];
 const r=s.recipes.find(r=>r.id===plan.meals[0].recipeId);r.ingredients+='\nQA sea salt | taste | to taste';
 s.lists.Costco.push(item({name:'QA onion',category:'Produce',amount:2,unit:'each'},'onion-c'));s.lists.Sprouts.push(item({name:'QA onion',category:'Produce',amount:1,unit:'each'},'onion-s'));
 s.planner.prices.push({id:'price:qa onion',name:'QA onion',store:'Costco',size:3,unit:'each',cents:100,updated:'2026-10-10',source:'estimated'});
 linkPlan(s,plan.id);validate(s);return s;
}
const row=(s,name,store)=>(store?s.lists[store]:Object.values(s.lists).flat()).find(i=>i.name===name);

// Failure caught: salt and pepper ("to taste", 0 packages) locked on the shopping list; checked rows acting three different ways.
test('a to-taste row from a real plan checks off, moves to In cart and comes back',async()=>{
 const s=linkedWeek(),salt=row(s,'QA sea salt');assert.equal(salt.planner.amount,0,'the plan really produces a 0-package row');
 s.store=salt.planner.store;s.lists[s.store].push(item({name:'Hand towel',category:'Household',amount:1,unit:'each'},'towel'));
 await withApp(s,'checkoff',async(doc,state)=>{
  const items=()=>doc.getElementById('items'),box=n=>items().querySelector(`[aria-label="Picked up ${n}"]`),cart=()=>items().querySelector('.in-cart');
  const tick=async(n,on=true)=>{const b=box(n);b.checked=on;b.dispatch('change');return state();};
  const inCart=n=>!!cart()?.querySelector(`[aria-label="Picked up ${n}"]`);
  assert.notEqual(box('QA sea salt').disabled,true);assert.equal(cart(),null);
  assert.equal(doc.getElementById('filter').children.some(o=>o.attrs.value==='needed'),false);
  let now=await tick('QA sea salt');assert.equal(row(now,'QA sea salt').checked,true);assert.ok(inCart('QA sea salt'));
  await tick('Hand towel');assert.ok(inCart('Hand towel'));assert.ok(inCart('QA sea salt'),'the plan recalculation does not uncheck it');
  now=await tick('QA sea salt',false);assert.equal(row(now,'QA sea salt').checked,false);assert.ok(!inCart('QA sea salt'));assert.ok(box('QA sea salt'));
  await tick('QA sea salt');doc.getElementById('reset').click();now=await state();assert.ok(now.lists[now.store].every(i=>!i.checked));assert.equal(cart(),null);
 });
});
test('a merged row checks and unchecks with its copy in the other store',()=>{
 const s=linkedWeek(),main=row(s,'QA onion','Costco'),copy=row(s,'QA onion','Sprouts');assert.ok(main.planner.amount>0);assert.equal(copy.planner.amount,0);
 setPickedUp(s,main,true);assert.ok(copy.checked);refreshGroceries(s);assert.ok(main.checked&&copy.checked);
 const others=Object.values(s.lists).flat().filter(i=>i.name!=='QA onion');assert.ok(others.every(i=>!i.checked),'no other row moves');
 setPickedUp(s,copy,false);assert.ok(!main.checked);
});
// Failure caught: now that salt can be checked, finishing a trip must neither fail on it nor leave it checked for next week.
test('finishing a trip clears checked to-taste rows and merged copies without inventing pantry stock',()=>{
 const s=linkedWeek(),salt=row(s,'QA sea salt'),onion=row(s,'QA onion','Costco'),week=s.planner.plans[0].id;
 if(salt.planner.store!=='Costco'){s.lists.Sprouts=s.lists.Sprouts.filter(i=>i!==salt);s.lists.Costco.push(salt);}
 setPickedUp(s,salt,true);setPickedUp(s,onion,true);
 recordPurchase(s,{week,store:'Costco',date:testPlanOptions.tripDate,cents:500,id:'qa-trip',receive:true});
 assert.ok(!s.pantry.some(i=>i.name==='QA sea salt'));assert.ok(s.pantry.some(i=>i.name==='QA onion'));
 assert.ok(Object.values(s.lists).flat().filter(i=>['QA sea salt','QA onion'].includes(i.name)).every(i=>!i.checked));validate(s);
});

// Failure caught: search missing a recipe, offering one the planner refuses, or "ench" listing French toast.
test('meal search finds every enchilada, gives a reason for what cannot be planned, and needs 2 letters',()=>{
 const s=plannerFixture();savePlan(s,generateWeek(s,testPlanOptions));const plan=s.planner.plans[0];
 assert.deepEqual(searchMeals(s,plan,0,'e'),[]);assert.deepEqual(searchMeals(s,plan,0,'  '),[]);
 const found=searchMeals(s,plan,0,'ench').map(x=>x.recipe.name);
 assert.deepEqual([...found].sort(),allRecipes(s).map(r=>r.name).filter(n=>/\bench/i.test(n)).sort());assert.ok(found.length>=2);assert.ok(!found.some(n=>/french/i.test(n)));
 assert.match(searchMeals(s,plan,0,'japanese lemon')[0].blocked,/Dessert recipe · planner is set to Dinner/);
 assert.match(searchMeals(s,plan,0,'dog treats')[0].blocked,/Not a household meal/);
 const second=allRecipes(s).find(r=>r.id===plan.meals[1].recipeId);assert.equal(searchMeals(s,plan,0,second.name)[0].blocked,'Already in this week');
 assert.equal(searchMeals(s,plan,1,second.name)[0].blocked,'Already this meal');
 // What search offers is exactly what the planner accepts.
 const offered=new Set(),ok=new Set(eligibleRecipes(s).map(r=>r.id));for(const r of allRecipes(s))for(const x of searchMeals(s,plan,0,r.name))if(!x.blocked)offered.add(x.recipe.id);
 assert.ok([...offered].every(id=>ok.has(id)));assert.deepEqual([...ok].filter(id=>!offered.has(id)).sort(),plan.meals.map(m=>m.recipeId).sort());
});
test('picking a recipe changes one slot only, updates a linked list, and respects locks',()=>{
 const s=plannerFixture();savePlan(s,generateWeek(s,testPlanOptions));const week=s.planner.plans[0].id;linkPlan(s,week);
 const before=structuredClone(s.planner.plans[0]),pick=searchMeals(s,before,2,'ench').find(x=>!x.blocked).recipe;
 replaceMeal(s,week,2,pick.id);const after=s.planner.plans[0];
 assert.equal(after.meals[2].recipeId,pick.id);assert.equal(after.meals[2].servings,before.meals[2].servings);
 for(const i of [0,1,3,4])assert.deepEqual(after.meals[i],before.meals[i]);assert.ok(after.linked);validate(s);
 assert.ok(Object.values(s.lists).flat().some(i=>/tortilla/i.test(i.name)),'the shopping list follows the new meal');
 assert.throws(()=>replaceMeal(s,week,1,pick.id),/Already in this week/);
 assert.throws(()=>replaceMeal(s,week,1,'fb-20261215-japanese-lemon-bread'),/planner is set to Dinner/);
 after.meals[1].locked=true;assert.throws(()=>replaceMeal(s,week,1,before.meals[2].recipeId),/Unlock the meal/);
});
test('the Search button opens a box in its own card, filters while typing, and one tap swaps the meal',async()=>{
 const s=plannerFixture(),week=weekStart();savePlan(s,generateWeek(s,{week,tripDate:week,seed:'qa'}));const old=structuredClone(s.planner.plans[0].meals);s.planner.plans[0].meals[1].locked=true;
 await withApp(s,'meal-search',async(doc,state)=>{
  doc.getElementById('tab-planner').click();const $=id=>doc.getElementById(id);
  assert.equal($('planner-search-toggle-1').disabled,true,'a locked meal cannot be searched');
  $('planner-search-toggle-0').click();const field=$('planner-search-input');assert.equal(doc.activeElement,field);assert.equal(doc.querySelectorAll('.planner-search').length,1);
  const type=v=>{field.value=v;field.dispatch('input');return doc.querySelectorAll('.planner-search-pick');};
  assert.equal(type('e').length,0);const picks=type('ench');assert.ok(picks.length>=2);assert.equal($('planner-search-input'),field,'typing keeps the same box, so the keyboard stays up');
  const use=picks.find(p=>!p.disabled),name=use.querySelector('strong').textContent;use.click();const now=await state();
  assert.equal(now.recipes.find(r=>r.id===now.planner.plans[0].meals[0].recipeId).name,name);assert.deepEqual(now.planner.plans[0].meals.slice(2),old.slice(2));assert.equal(doc.querySelector('.planner-search'),null);
 });
});
