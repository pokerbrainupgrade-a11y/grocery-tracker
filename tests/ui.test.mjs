import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {seed,add,save,load,CATEGORIES} from '../model.js';
import {addRecipeIngredients} from '../recipe-model.js';
import {updateStock} from '../inventory-model.js';
import {documentFixture} from './dom-fixture.mjs';
import {CATEGORY_UI,categoryBadge,setupTabs,updateTabs} from '../ui.js';
import {IDBFactory} from 'fake-indexeddb';
import {openLocalStore} from '../local-storage.js';

const memory=()=>{const values=new Map();return {getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)};};
const blank=()=>{const s=seed();s.lists={Costco:[],Sprouts:[]};return s;};
const recipe={name:'Test dinner',ingredients:'Carrots | 2 | lb\nWater | 1 | cup\nBlack pepper | 1 | tsp'};
let id=0;const makeId=()=>`ui-test-${id++}`;

test('explicit recipe targets preserve store selection, separate quantities and store category memory',()=>{
 const s=blank();s.store='Costco';s.categoryMemory['Sprouts:carrots']='Frozen';
 add(s,{name:'Carrots',amount:7,unit:'each',checked:true,notes:'Keep this'},makeId());const costco=structuredClone(s.lists.Costco);
 const first=addRecipeIngredients(s,recipe,2,makeId,'Sprouts');
 assert.equal(s.store,'Costco');assert.deepEqual(s.lists.Costco,costco);assert.equal(first.added,2);
 const carrot=s.lists.Sprouts.find(i=>i.name==='Carrots');assert.equal(carrot.amount,4);assert.equal(carrot.category,'Frozen');
 assert.ok(s.catalog.some(c=>c.store==='Sprouts'&&c.name==='Carrots'));assert.ok(!s.lists.Sprouts.some(i=>i.name==='Water'));
 carrot.checked=true;assert.equal(addRecipeIngredients(s,recipe,3,makeId,'Sprouts').existing,2);assert.equal(carrot.amount,6);assert.equal(carrot.checked,false);
 addRecipeIngredients(s,recipe,1,makeId,'Costco');assert.equal(s.lists.Costco[0].amount,7);assert.equal(s.lists.Costco[0].notes,'Keep this');assert.equal(s.lists.Costco[0].checked,false);
 const storage=memory();save(storage,s);assert.deepEqual(load(storage),s);
});
test('invalid store fails without mutation and confirmed pantry stock that covers an ingredient skips it for either explicit destination',()=>{
 const s=blank(),before=structuredClone(s);assert.throws(()=>addRecipeIngredients(s,recipe,1,makeId,'Unknown'));assert.deepEqual(s,before);
 // Rule change 2026-12-03 (contract §6.5): usable stock covering the need skips the line; a bare legacy Have row does not.
 s.pantry.push({...s.lists.Costco[0]||{id:'legacy',name:'Carrots',category:'Produce',quantity:'1 each',amount:1,unit:'each',price:null,checked:false,notes:'',favorite:false,priority:false,photo:'',barcode:'',priceDate:'',review:false},id:'legacy-carrots',name:'Carrots',store:'Costco',stock:'have',expiry:''});
 assert.equal(addRecipeIngredients(s,recipe,1,makeId,'Costco').skipped,0);assert.ok(s.lists.Costco.some(i=>i.name==='Carrots'));s.lists.Costco=[];s.pantry=[];
 updateStock(s,{name:'Carrots',amount:2,unit:'lb',store:'Sprouts'});assert.equal(addRecipeIngredients(s,recipe,1,makeId,'Costco').skipped,1);assert.equal(s.lists.Costco.find(i=>i.name==='Carrots').amount,0,'covered: kept at zero, off the list');
 assert.equal(addRecipeIngredients(s,recipe,1,makeId,'Sprouts').skipped,0,'the 2 lb are already counted against the Costco line');assert.equal(s.lists.Sprouts.find(i=>i.name==='Carrots').amount,2);
});

test('tabs support click, keyboard wrap, Home/End, one selected tab and one visible panel',()=>{
 const doc=documentFixture(['list','catalog','pantry','meals','planner','family'].map(name=>`<button data-tab="${name}"></button><section id="pane-${name}"></section>`).join(''));
 setupTabs(doc,name=>updateTabs(doc,name));updateTabs(doc,'list');const tabs=doc.querySelectorAll('[data-tab]');
 tabs[0].dispatch('keydown',{key:'ArrowLeft'});assert.equal(doc.activeElement,tabs[5]);assert.equal(tabs[5].attrs['aria-selected'],'true');
 tabs[5].dispatch('keydown',{key:'ArrowRight'});assert.equal(doc.activeElement,tabs[0]);tabs[0].dispatch('keydown',{key:'End'});assert.equal(doc.activeElement,tabs[5]);tabs[5].dispatch('keydown',{key:'Home'});assert.equal(doc.activeElement,tabs[0]);
 tabs[3].click();assert.equal(tabs.filter(b=>b.tabIndex===0).length,1);assert.equal(doc.getElementById('pane-meals').hidden,false);assert.equal(doc.getElementById('pane-list').hidden,true);
});
test('all categories have an icon and explicit readable text, not color-only labels',()=>{
 const doc=documentFixture('');assert.deepEqual(Object.keys(CATEGORY_UI),CATEGORIES);
 for(const category of CATEGORIES){const badge=categoryBadge(category,doc);assert.equal(badge.textContent,category);assert.equal(badge.children[0].attrs['aria-hidden'],'true');assert.ok(badge.children[0].children.length>0);}
});
test('category and action text colors meet 4.5:1 contrast; offline assets include the UI module',async()=>{
 const css=await readFile('styles.css','utf8'),colors=Object.fromEntries([...css.matchAll(/--([\w-]+):\s*(#[\da-f]{3}(?:[\da-f]{3})?)(?=;)/g)].map(m=>[m[1],m[2]]));
 const luminance=hex=>{const full=hex.length===4?'#'+[...hex.slice(1)].map(c=>c+c).join(''):hex;return [0.2126,0.7152,0.0722].reduce((sum,weight,index)=>{const x=parseInt(full.slice(1+index*2,3+index*2),16)/255;return sum+weight*(x<=0.04045?x/12.92:((x+0.055)/1.055)**2.4);},0);};
 const ratio=(a,b)=>{const [lo,hi]=[luminance(colors[a]),luminance(colors[b])].sort((a,b)=>a-b);return (hi+.05)/(lo+.05);};
 for(const [name]of Object.values(CATEGORY_UI))assert.ok(ratio(name,name+'-soft')>=4.5,name);
 for(const [a,b]of [['white','accent'],['white','costco'],['ink','paper'],['muted','paper']])assert.ok(ratio(a,b)>=4.5,a+' on '+b);
 assert.match(await readFile('sw.js','utf8'),/'\.\/ui.js'/);assert.match(await readFile('build.mjs','utf8'),/'ui.js'/);
});

test('actual gallery store buttons, recipe details, scaling, meal calendar, reload and Family isolation work through DOM controls',async()=>{
 const html=await readFile('index.html','utf8'),storage=memory(),factory=new IDBFactory(),s=blank();s.meals=[{id:'meal',date:'2026-10-10',recipeId:s.recipes[0].id}];save(storage,s);
 const db=await openLocalStore(factory);await db.put('snapshot',{state:s,migration:'complete',connected:false});
 const globals={document:globalThis.document,window:globalThis.window,navigator:Object.getOwnPropertyDescriptor(globalThis,'navigator'),localStorage:globalThis.localStorage,indexedDB:globalThis.indexedDB};
 let app;const boot=async suffix=>{globalThis.document=documentFixture(html);globalThis.window={addEventListener(){}};Object.defineProperty(globalThis,'navigator',{value:{},configurable:true});globalThis.localStorage=storage;globalThis.indexedDB=factory;app=await import('../app.js?test='+suffix);await app.flushStorage();return globalThis.document;};
 const state=async()=>{await app.flushStorage();return app.currentState();};
 try{
  let doc=await boot('one');doc.getElementById('tab-meals').click();
  const cards=()=>doc.getElementById('recipes').children,detail=()=>doc.getElementById('recipe-dialog-content'),open=id=>cards().find(c=>c.dataset.recipeId===id).querySelector('.recipe-image-button').click(),close=()=>doc.getElementById('recipe-dialog-close').click();
  assert.equal(cards().length,12);assert.match(doc.getElementById('recipe-count').textContent,/119 of 119/);assert.equal(doc.getElementById('recipe-selection').hidden,true);
  open(s.recipes[0].id);assert.equal(doc.getElementById('recipe-dialog').open,true);assert.equal(doc.getElementById('recipe-dialog-title').textContent,s.recipes[0].name);
  const batch=detail().querySelector('input[type="number"]');batch.value='8';batch.dispatch('input');detail().querySelector('.store-add.sprouts').click();
  let after=await state();assert.equal(after.store,'Costco');assert.equal(after.lists.Costco.length,0);assert.ok(after.lists.Sprouts.length>0);const sproutsCount=after.lists.Sprouts.length;
  assert.match(doc.getElementById('status').textContent,/Sprouts|Ingredients saved/);assert.equal(detail().querySelector('input[type="number"]').value,8);assert.equal(doc.activeElement.attrs['aria-label'].endsWith('to Sprouts'),true);assert.equal(doc.getElementById('recipe-dialog').open,true);
  detail().querySelector('.store-add.sprouts').click();assert.equal((await state()).lists.Sprouts.length,sproutsCount);
  close();assert.equal(doc.getElementById('recipe-dialog').open,false);assert.equal(doc.activeElement,cards()[0].querySelector('.recipe-image-button'));assert.equal(cards()[0].querySelector('.tile-serving-count').textContent,'8 servings');
  cards()[0].querySelector('.store-add.costco').click();after=await state();assert.equal(after.lists.Costco[0].amount,after.lists.Sprouts[0].amount);
  doc.getElementById('meal-list-costco').click();after=await state();assert.ok(after.lists.Costco.length>0);assert.equal(after.lists.Sprouts.length,sproutsCount);
  const collection=doc.getElementById('recipe-collection');collection.value='AIP Meals';collection.dispatch('input');assert.equal(cards().length,10);assert.ok(cards().every(c=>c.textContent.includes('Core AIP Elimination')));
  for(const recipe of s.recipes.filter(r=>r.collection==='AIP Meals')){open(recipe.id);assert.equal(detail().querySelector('pre').textContent,recipe.originalIngredients);assert.equal(detail().querySelector('.recipe-instructions').textContent,recipe.notes);assert.equal(detail().querySelector('.recipe-ingredients').children.length,recipe.ingredients.split('\n').length);close();}
  const protein=doc.getElementById('recipe-protein');protein.value='Pork';protein.dispatch('input');assert.equal(cards().length,1);assert.match(doc.getElementById('recipes').textContent,/Carnitas/);
  protein.value='all';protein.dispatch('input');const shortId=cards()[0].dataset.recipeId;open(shortId);
  const original=detail().querySelector('pre').textContent,servings=detail().querySelector('input[type="number"]');servings.value='8';servings.dispatch('input');assert.match(detail().querySelector('.recipe-ingredients').textContent,/4 lb/);assert.equal(detail().querySelector('pre').textContent,original);
  servings.value='0';servings.dispatch('input');const beforeInvalid=structuredClone(await state());assert.equal(servings.attrs['aria-invalid'],'true');assert.ok(detail().querySelector('.store-add.sprouts').disabled);detail().querySelector('.store-add.sprouts').click();assert.deepEqual(await state(),beforeInvalid);
  servings.value='8';servings.dispatch('input');assert.equal(servings.attrs['aria-invalid'],undefined);assert.equal(detail().querySelector('.store-add.sprouts').disabled,false);close();
  for(const card of [cards()[0],cards()[2]]){const select=card.querySelector('input');select.checked=true;select.dispatch('change');assert.equal(card.querySelector('.recipe-select').textContent,'Selected');}
  assert.equal(doc.getElementById('recipe-selection').hidden,false);assert.match(doc.getElementById('selection-count').textContent,/2 selected/);assert.match(doc.getElementById('selection-preview').textContent,/4 sprig \+ 2 tbsp/);
  const beforeAipCostco=structuredClone((await state()).lists.Costco);doc.getElementById('selected-sprouts').click();assert.deepEqual((await state()).lists.Costco,beforeAipCostco);
  const afterAipSprouts=structuredClone((await state()).lists.Sprouts);doc.getElementById('selected-sprouts').click();assert.deepEqual((await state()).lists.Sprouts,afterAipSprouts);
  doc.getElementById('selected-costco').click();assert.deepEqual((await state()).lists.Sprouts,afterAipSprouts);
  collection.value='Healthy Meals';collection.dispatch('input');assert.equal(cards().length,12);assert.match(doc.getElementById('selection-count').textContent,/2 selected/);after=await state();
  const familyBefore=structuredClone(after.lists);doc.getElementById('tab-family').click();assert.equal(doc.getElementById('pane-family').hidden,false);const familyButtons=doc.getElementById('family-recipes').querySelectorAll('button');assert.equal(familyButtons.length,6);assert.ok(familyButtons.every(b=>b.className==='cook-start'&&!/Costco|Sprouts|Add/.test(b.textContent)),'Family cards carry only the cooking button (2026-12-14 guided cards), never a store button');
  const tick=doc.getElementById('family-recipes').querySelector('input');tick.checked=true;tick.dispatch('change');assert.deepEqual((await state()).lists,familyBefore);
  const saved=await state();doc=await boot('reload');assert.deepEqual(await state(),saved);assert.equal(doc.getElementById('family-recipes').querySelector('input').checked,true);
  for(const tab of doc.querySelectorAll('[data-tab]')){assert.equal(tab.attrs.role,'tab');assert.equal(doc.getElementById('pane-'+tab.dataset.tab).attrs.role,'tabpanel');}
 }finally{globalThis.document=globals.document;globalThis.window=globals.window;globalThis.localStorage=globals.localStorage;globalThis.indexedDB=globals.indexedDB;if(globals.navigator)Object.defineProperty(globalThis,'navigator',globals.navigator);else delete globalThis.navigator;}
});
