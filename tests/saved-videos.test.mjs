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
import {recipeShoppingRows,addRecipeIngredients} from '../recipe-model.js';
import {RECIPE_ART} from '../recipe-art.js';

test('84 Saved Videos records seed alongside the 32 regular recipes with the expected collection counts',()=>{
 const s=seed();validate(s);
 assert.equal(FACEBOOK_RECIPES.length,84);assert.equal(s.recipes.length,116);assert.equal(new Set(s.recipes.map(r=>r.id)).size,116);
 assert.ok(FACEBOOK_RECIPES.every(r=>r.id.startsWith('fb-20261130-')&&r.collection==='Saved Videos'&&!RECIPE_ART[r.id]));
 const count=collection=>s.recipes.filter(r=>matchesRecipe(r,{collection})).length;
 assert.equal(count('Saved Videos'),84);assert.equal(count('Healthy Meals'),10);assert.equal(count('AIP Meals'),10);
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
 const old=seed();old.recipes=old.recipes.filter(r=>!r.id.startsWith('fb-'));assert.equal(old.recipes.length,32);old.recipes[0].notes='Owner edit survives upgrade';
 const db=await openLocalStore(factory);await db.put('snapshot',{state:old,migration:'complete',connected:false});db.close();
 const previous={document:globalThis.document,window:globalThis.window,navigator:Object.getOwnPropertyDescriptor(globalThis,'navigator'),localStorage:globalThis.localStorage,indexedDB:globalThis.indexedDB};
 globalThis.document=documentFixture(html);globalThis.window={addEventListener(){}};globalThis.localStorage=storage;globalThis.indexedDB=factory;Object.defineProperty(globalThis,'navigator',{value:{},configurable:true});
 try{
  const app=await import('../app.js?test=saved-videos-upgrade');await app.flushStorage();const s=app.currentState();
  assert.equal(s.recipes.length,116);assert.equal(new Set(s.recipes.map(r=>r.id)).size,116);
  assert.equal(s.recipes[0].notes,'Owner edit survives upgrade');
  assert.equal(s.recipes.filter(r=>r.collection==='Saved Videos').length,FACEBOOK_RECIPES.length);
  const reopened=await openLocalStore(factory),saved=await reopened.get('snapshot');reopened.close();assert.equal(saved.state.recipes.length,116);
 }finally{globalThis.document=previous.document;globalThis.window=previous.window;globalThis.localStorage=previous.localStorage;globalThis.indexedDB=previous.indexedDB;if(previous.navigator)Object.defineProperty(globalThis,'navigator',previous.navigator);else delete globalThis.navigator;}
});
