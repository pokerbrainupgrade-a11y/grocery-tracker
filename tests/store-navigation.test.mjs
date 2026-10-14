import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {IDBFactory} from 'fake-indexeddb';
import {seed,item} from '../model.js';
import {openLocalStore} from '../local-storage.js';
import {documentFixture} from './dom-fixture.mjs';

test('existing V7 groceries can browse both stores before the visible copy confirmation, then edit and reload safely',async()=>{
 const original=seed();original.store='Sprouts';original.lists.Costco=[item({name:'Saved Costco rice',amount:3,unit:'lb',notes:'Keep this note',checked:true},'saved-costco')];original.lists.Sprouts=[item({name:'Saved Sprouts carrots',amount:2,unit:'lb'},'saved-sprouts')];original.recipes[0].notes='Keep my recipe edit';
 const raw=JSON.stringify(original),factory=new IDBFactory(),storage={getItem:key=>key==='grocery-tracker:v1'?raw:null};
 const html=await readFile(new URL('../index.html',import.meta.url),'utf8'),db=await openLocalStore(factory);
 const previous={document:globalThis.document,window:globalThis.window,navigator:Object.getOwnPropertyDescriptor(globalThis,'navigator'),localStorage:globalThis.localStorage,indexedDB:globalThis.indexedDB};
 let app;const boot=async suffix=>{globalThis.document=documentFixture(html);globalThis.window={addEventListener(){}};globalThis.localStorage=storage;globalThis.indexedDB=factory;Object.defineProperty(globalThis,'navigator',{value:{},configurable:true});app=await import('../app.js?test=store-navigation-'+suffix);await app.flushStorage();return globalThis.document;};
 try{
  let doc=await boot('pending');const button=store=>doc.querySelector(`[data-store="${store}"]`);
  button('Costco').click();assert.equal(app.currentState().store,'Costco');assert.equal(doc.getElementById('store-title').textContent,'Costco');assert.deepEqual(app.currentState().lists,original.lists);assert.equal(await db.get('snapshot'),undefined);assert.equal(storage.getItem('grocery-tracker:v1'),raw);
  const prompt=doc.getElementById('migration-preview');assert.equal(prompt.hidden,false);assert.equal(prompt.parent.tagName,'MAIN');assert.equal(doc.getElementById('status').className.includes('error'),false);
  button('Sprouts').click();assert.equal(app.currentState().store,'Sprouts');assert.deepEqual(app.currentState().lists,original.lists);
  doc.getElementById('name').value='Blocked until copy';doc.getElementById('quantity').value='1';doc.getElementById('add-form').dispatch('submit');assert.deepEqual(app.currentState().lists,original.lists);assert.equal(await db.get('snapshot'),undefined);
  doc.getElementById('migration-confirm').click();await app.flushStorage();assert.equal(prompt.hidden,true);
  const saved=(await db.get('snapshot')).state;assert.deepEqual(saved.lists,original.lists);assert.deepEqual(saved.recipes,original.recipes);assert.equal(storage.getItem('grocery-tracker:v1'),raw);
  button('Costco').click();await app.flushStorage();doc.getElementById('name').value='New Costco oats';doc.getElementById('quantity').value='1';doc.getElementById('add-form').dispatch('submit');await app.flushStorage();assert.ok(app.currentState().lists.Costco.some(i=>i.name==='New Costco oats'));
  doc=await boot('reload');assert.equal(doc.getElementById('migration-preview').hidden,true);assert.equal(app.currentState().store,'Costco');assert.ok(app.currentState().lists.Costco.some(i=>i.id==='saved-costco'&&i.checked&&i.notes==='Keep this note'));assert.ok(app.currentState().lists.Costco.some(i=>i.name==='New Costco oats'));assert.deepEqual(app.currentState().lists.Sprouts,original.lists.Sprouts);assert.equal(storage.getItem('grocery-tracker:v1'),raw);
 }finally{db.close();globalThis.document=previous.document;globalThis.window=previous.window;globalThis.localStorage=previous.localStorage;globalThis.indexedDB=previous.indexedDB;if(previous.navigator)Object.defineProperty(globalThis,'navigator',previous.navigator);else delete globalThis.navigator;}
});
