import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {seed} from '../model.js';
import {FACEBOOK_RECIPES} from '../facebook-recipes.js';
import {documentFixture} from './dom-fixture.mjs';
import {IDBFactory} from 'fake-indexeddb';
import {openLocalStore} from '../local-storage.js';
import {validate,ensureStarterRecipes} from '../model.js';
import {matchesRecipe,validRecipeMetadata} from '../recipe-metadata.js';
import {recipeShoppingRows,addRecipeIngredients,parseRecipeIngredients,recipeSelectionShoppingRows} from '../recipe-model.js';
import {ensurePlanner,eligibleRecipes,allRecipes,generateWeek,convert,estimate} from '../planner-engine.js';
import {RECIPE_ART} from '../recipe-art.js';

test('84 Saved Videos records seed alongside the 32 regular recipes with the expected collection counts',()=>{
 const s=seed();validate(s);
 assert.equal(FACEBOOK_RECIPES.length,84);assert.equal(s.recipes.length,118);assert.equal(new Set(s.recipes.map(r=>r.id)).size,118);
 assert.ok(FACEBOOK_RECIPES.every(r=>r.id.startsWith('fb-20261130-')&&r.collection==='Saved Videos'&&!RECIPE_ART[r.id]));
 const count=collection=>s.recipes.filter(r=>matchesRecipe(r,{collection})).length;
 assert.equal(count('Saved Videos'),84);assert.equal(count('Healthy Meals'),12);assert.equal(count('AIP Meals'),10);
 assert.equal(s.recipes.filter(r=>r.id.startsWith('family-')).length,0);assert.equal(ensureStarterRecipes(s),0);
 const completeness={};for(const r of FACEBOOK_RECIPES)completeness[r.sourceCompleteness]=(completeness[r.sourceCompleteness]||0)+1;
 assert.deepEqual(completeness,{Ingredients:49,Partial:23,Full:12});
});
test('every Saved Videos record passes the app recipe rules, and unstated amounts stay unquantified when added',()=>{
 for(const r of FACEBOOK_RECIPES){const original=JSON.stringify(r);assert.ok(validRecipeMetadata(r),r.name);assert.ok(recipeShoppingRows(r).length>0,r.name);assert.equal(JSON.stringify(r),original);}
 const patties=FACEBOOK_RECIPES.find(r=>r.name==='Cheesy Chicken Patties (No Leftovers)');assert.ok(recipeShoppingRows(patties).every(row=>row.amount===null));
 const s=seed();s.lists={Costco:[],Sprouts:[]};let n=0;const id=()=>'fb-test-'+n++;
 addRecipeIngredients(s,patties,1,id,'Costco');const first=structuredClone(s.lists.Costco);assert.equal(first.length,10);
 addRecipeIngredients(s,patties,1,id,'Costco');assert.equal(s.lists.Costco.length,10);validate(s);
});
test('facebook-recipes.js ships in the build and the offline cache',async()=>{
 const sw=await readFile('sw.js','utf8'),build=await readFile('build.mjs','utf8');
 assert.ok(sw.includes("'./facebook-recipes.js'"));assert.ok(build.includes("'facebook-recipes.js'"));
});

test('an existing device snapshot with only the original 32 recipes gains Saved Videos on load, keeping edits without duplicates',async()=>{
 const html=await readFile('index.html','utf8'),values=new Map(),storage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)},factory=new IDBFactory();
 const old=seed();old.recipes=old.recipes.filter(r=>!r.id.startsWith('fb-')&&!/-2026121\d-/.test(r.id));assert.equal(old.recipes.length,32);old.recipes[0].notes='Owner edit survives upgrade';
 const db=await openLocalStore(factory);await db.put('snapshot',{state:old,migration:'complete',connected:false});db.close();
 const previous={document:globalThis.document,window:globalThis.window,navigator:Object.getOwnPropertyDescriptor(globalThis,'navigator'),localStorage:globalThis.localStorage,indexedDB:globalThis.indexedDB};
 globalThis.document=documentFixture(html);globalThis.window={addEventListener(){}};globalThis.localStorage=storage;globalThis.indexedDB=factory;Object.defineProperty(globalThis,'navigator',{value:{},configurable:true});
 try{
  const app=await import('../app.js?test=saved-videos-upgrade');await app.flushStorage();const s=app.currentState();
  assert.equal(s.recipes.length,118);assert.equal(new Set(s.recipes.map(r=>r.id)).size,118);
  assert.equal(s.recipes[0].notes,'Owner edit survives upgrade');
  assert.equal(s.recipes.filter(r=>r.collection==='Saved Videos').length,FACEBOOK_RECIPES.length);
  const reopened=await openLocalStore(factory),saved=await reopened.get('snapshot');reopened.close();assert.equal(saved.state.recipes.length,118);
 }finally{globalThis.document=previous.document;globalThis.window=previous.window;globalThis.localStorage=previous.localStorage;globalThis.indexedDB=previous.indexedDB;if(previous.navigator)Object.defineProperty(globalThis,'navigator',previous.navigator);else delete globalThis.navigator;}
});

const NOT_HOUSEHOLD_MEALS=['fb-20261130-baby-first-food-bowl','fb-20261130-ginger-turmeric-shot','fb-20261130-husky-dog-treats','fb-20261130-onion-celery-garlic-broth','fb-20261130-onion-honey-citrus-syrup','fb-20261130-onion-honey-tea','fb-20261130-watermelon-dog-treats'];
test('the planner never auto-schedules pet food, baby food or home remedies (Codex repro: all types, week 2026-11-30, seed 11)',()=>{
 const s=seed(),settings=ensurePlanner(s).settings;settings.filters={regular:true,aip:true,family:true};
 for(const mealType of ['all','Dinner','Breakfast']){settings.mealType=mealType;assert.deepEqual(eligibleRecipes(s).filter(r=>NOT_HOUSEHOLD_MEALS.includes(r.id)),[],mealType);}
 settings.mealType='all';const eligible=new Set(eligibleRecipes(s).map(r=>r.id));
 assert.deepEqual(allRecipes(s).filter(r=>!eligible.has(r.id)).map(r=>r.id).sort(),NOT_HOUSEHOLD_MEALS);
 settings.filters={regular:true,aip:true,family:false};
 for(const key of ['11',...Array.from({length:20},(_,i)=>String(i))]){const plan=generateWeek(s,{week:'2026-11-30',seed:key});assert.deepEqual(plan.meals.filter(m=>NOT_HOUSEHOLD_MEALS.includes(m.recipeId)),[],'seed '+key);}
 const shown=s.recipes.filter(r=>NOT_HOUSEHOLD_MEALS.includes(r.id));assert.equal(shown.length,7);assert.ok(shown.every(r=>matchesRecipe(r,{collection:'Saved Videos'})));
 s.lists={Costco:[],Sprouts:[]};let n=0;addRecipeIngredients(s,shown.find(r=>r.id==='fb-20261130-watermelon-dog-treats'),1,()=>'pet-test-'+n++,'Costco');assert.ok(s.lists.Costco.length>0);validate(s);
});

const byId=id=>FACEBOOK_RECIPES.find(r=>r.id===id);
const FLUID_OUNCE_ROWS={'fb-20261130-cannoli-espresso-martini':['Espresso','Vodka','Coffee liqueur','Heavy cream'],'fb-20261130-polyjuice-cocktail':['Tequila','Green apple syrup'],'fb-20261130-witches-brew-cocktail':['Malibu liqueur','Vodka','Orange juice','Lime juice','Sparkling water']};
test('cocktail liquids are stored in fluid ounces, and every weight ounce is left alone',()=>{
 for(const [id,names] of Object.entries(FLUID_OUNCE_ROWS)){
  const r=byId(id),original=r.originalIngredients.split('\n');
  for(const row of parseRecipeIngredients(r.ingredients))assert.equal(row.unit==='fl oz',names.includes(row.name),id+': '+row.name);
  for(const name of names)assert.ok(original.some(line=>new RegExp('^\\d+(?:\\.\\d+)? fl oz '+name+'$').test(line)),id+' original: '+name);
  assert.ok(!original.some(line=>/^\d+(?:\.\d+)? oz /.test(line)),id+' original keeps no weight oz');
 }
 const rows=FACEBOOK_RECIPES.flatMap(r=>parseRecipeIngredients(r.ingredients).map(x=>({...x,id:r.id})));
 assert.equal(rows.filter(x=>x.unit==='fl oz').length,11);
 assert.deepEqual(rows.filter(x=>x.unit==='oz'),[{name:'Mascarpone',amount:8,unit:'oz',id:'fb-20261130-basque-burnt-cheesecake'}]);
});
test('fluid ounces are volume in both quantity engines: 2 fl oz vodka is about 59.15 ml, and 3 fl oz heavy cream combines with cups',()=>{
 const martini=byId('fb-20261130-cannoli-espresso-martini'),rows=parseRecipeIngredients(martini.ingredients);
 const vodka=rows.find(x=>x.name==='Vodka'),cream=rows.find(x=>x.name==='Heavy cream');
 assert.equal(vodka.amount,2);assert.ok(Math.abs(convert(vodka.amount,vodka.unit,'ml')-59.1471)<0.001,'vodka ml');
 assert.equal(cream.amount,3);assert.ok(Math.abs(convert(1,'fl oz','tsp')-6)<1e-9);assert.ok(Math.abs(convert(8,'fl oz','cup')-1)<1e-9);
 // Recipe engine: a cup-based heavy cream requirement and the martini's 3 fl oz become one quantity (1 cup + 3/8 cup).
 const sauce={name:'Cream sauce',ingredients:'Heavy cream | 1 | cup'};
 assert.deepEqual(recipeSelectionShoppingRows([{recipe:sauce},{recipe:martini}]).filter(x=>x.name==='Heavy cream'),[{name:'Heavy cream',amount:1.375,unit:'cup',quantity:'1⅜ cup'}]);
 // Planner engine: one volume requirement, no "quantities stay separate" warning (3 fl oz + 8 fl oz).
 const e=estimate(seed(),[{...cream,source:'meal',recipeId:martini.id},{name:'Heavy cream',amount:1,unit:'cup',source:'meal',recipeId:'cream-sauce'}],'2026-11-30');
 assert.ok(!e.warnings.some(w=>w.includes('Heavy cream')),e.warnings.join(' '));
 const lines=e.lines.filter(l=>l.name==='Heavy cream');assert.equal(lines.length,1);assert.equal(lines[0].dimension,'volume');
 assert.equal(lines[0].net.length,1);assert.equal(lines[0].net[0].unit,'fl oz');assert.ok(Math.abs(lines[0].net[0].amount-11)<1e-9);
});
