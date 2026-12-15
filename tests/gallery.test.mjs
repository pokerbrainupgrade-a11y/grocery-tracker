import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {seed,save,load} from '../model.js';
import {PHOTO_ATLASES,RECIPE_ART} from '../recipe-art.js';
import {recipeMedia} from '../recipe-view.js';
import {documentFixture} from './dom-fixture.mjs';
import {IDBFactory} from 'fake-indexeddb';
import {openLocalStore} from '../local-storage.js';

test('every original regular recipe has one unique, bounded food photo and both atlases ship offline',async()=>{
 // Recipes added after the 2026-10-09 photo shoot (and Saved Videos) use the honest fallback, never a borrowed slot.
 const all=seed().recipes,recipes=all.filter(r=>r.collection!=='Saved Videos'&&!/-2026121\d-/.test(r.id)),slots=new Set();assert.equal(recipes.length,32);assert.ok(all.filter(r=>/-2026121\d-/.test(r.id)).every(r=>!RECIPE_ART[r.id]));assert.ok(all.filter(r=>r.collection==='Saved Videos').every(r=>!RECIPE_ART[r.id]));assert.deepEqual(Object.keys(RECIPE_ART).sort(),recipes.map(r=>r.id).sort());
 const sw=await readFile('sw.js','utf8'),build=await readFile('build.mjs','utf8');
 for(const recipe of recipes){const art=RECIPE_ART[recipe.id];assert.ok(PHOTO_ATLASES[art.atlas]);assert.ok(Number.isInteger(art.column)&&art.column>=0&&art.column<4);assert.ok(Number.isInteger(art.row)&&art.row>=0&&art.row<4);slots.add(`${art.atlas}:${art.row}:${art.column}`);}
 assert.equal(slots.size,32);
 for(const atlas of PHOTO_ATLASES){const png=await readFile(atlas.src);assert.equal(png.subarray(0,8).toString('hex'),'89504e470d0a1a0a');assert.equal(png.readUInt32BE(16),atlas.width);assert.equal(png.readUInt32BE(20),atlas.height);assert.ok(sw.includes('./'+atlas.src));}
 for(const module of ['recipe-art.js','recipe-view.js']){assert.ok(sw.includes('./'+module));assert.ok(build.includes(module));}assert.ok(build.includes("cp('recipe-photos'"));
});

test('custom recipes use an honest fallback instead of inheriting another recipe photo',()=>{
 const previous=globalThis.document;globalThis.document=documentFixture('');
 try{const frame=recipeMedia({id:'custom',name:'My dinner'});assert.ok(frame.className.includes('recipe-media-fallback'));assert.equal(frame.querySelector('image'),null);assert.match(frame.textContent,/Your own creation/);}finally{globalThis.document=previous;}
});

test('gallery pages reach all recipes, retain cross-page selections, reset after filtering, and titles open details',async()=>{
 const html=await readFile('index.html','utf8'),values=new Map(),storage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)},factory=new IDBFactory(),s=seed();s.lists={Costco:[],Sprouts:[]};save(storage,s);
 const db=await openLocalStore(factory);await db.put('snapshot',{state:s,migration:'complete',connected:false});
 const previous={document:globalThis.document,window:globalThis.window,navigator:Object.getOwnPropertyDescriptor(globalThis,'navigator'),localStorage:globalThis.localStorage,indexedDB:globalThis.indexedDB};
 globalThis.document=documentFixture(html);globalThis.window={addEventListener(){}};globalThis.localStorage=storage;globalThis.indexedDB=factory;Object.defineProperty(globalThis,'navigator',{value:{},configurable:true});let app;
 try{
  app=await import('../app.js?test=gallery');await app.flushStorage();const state=async()=>{await app.flushStorage();return app.currentState();};const doc=globalThis.document;doc.getElementById('tab-meals').click();const cards=()=>doc.getElementById('recipes').children,ids=[];
  const tick=()=>{const input=cards()[0].querySelector('input');input.checked=true;input.dispatch('change');};
  assert.equal(doc.getElementById('recipe-prev').disabled,true);tick();ids.push(...cards().map(c=>c.dataset.recipeId));
  doc.getElementById('recipe-next').click();assert.equal(cards().length,12);tick();ids.push(...cards().map(c=>c.dataset.recipeId));
  for(let page=3;page<=9;page++){doc.getElementById('recipe-next').click();assert.equal(cards().length,12);ids.push(...cards().map(c=>c.dataset.recipeId));}
  doc.getElementById('recipe-next').click();assert.equal(cards().length,11);assert.match(doc.getElementById('recipe-page').textContent,/Page 10 of 10/);assert.equal(doc.getElementById('recipe-next').disabled,true);ids.push(...cards().map(c=>c.dataset.recipeId));assert.deepEqual(ids,s.recipes.map(r=>r.id));assert.equal(new Set(ids).size,119);
  for(let page=10;page>1;page--)doc.getElementById('recipe-prev').click();assert.equal(cards()[0].querySelector('input').checked,true);assert.match(doc.getElementById('selection-count').textContent,/2 selected/);
  const costco=structuredClone((await state()).lists.Costco);doc.getElementById('selected-sprouts').click();let current=await state();assert.deepEqual(current.lists.Costco,costco);assert.ok(current.lists.Sprouts.length>0);
  doc.getElementById('recipe-next').click();doc.getElementById('recipe-next').click();const search=doc.getElementById('recipe-search');search.value='Pumpkin';search.dispatch('input');assert.equal(cards().length,1);assert.match(doc.getElementById('recipe-page').textContent,/Page 1 of 1/);assert.equal(doc.getElementById('recipe-pagination').hidden,true);
  cards()[0].querySelector('.recipe-title-button').click();assert.equal(doc.getElementById('recipe-dialog').open,true);assert.match(doc.getElementById('recipe-dialog-title').textContent,/Pumpkin/);assert.equal(doc.getElementById('recipe-dialog-content').querySelector('.recipe-instructions').textContent,s.recipes[1].notes);doc.getElementById('recipe-dialog-close').click();assert.equal(doc.activeElement,cards()[0].querySelector('.recipe-image-button'));
  search.value='no such recipe';search.dispatch('input');assert.match(doc.getElementById('recipes').textContent,/No recipes match/);assert.equal(doc.getElementById('recipe-next').disabled,true);assert.match(doc.getElementById('selection-count').textContent,/2 selected/);
  doc.getElementById('selection-clear').click();assert.equal(doc.getElementById('recipe-selection').hidden,true);
 }finally{globalThis.document=previous.document;globalThis.window=previous.window;globalThis.localStorage=previous.localStorage;globalThis.indexedDB=previous.indexedDB;if(previous.navigator)Object.defineProperty(globalThis,'navigator',previous.navigator);else delete globalThis.navigator;}
});
