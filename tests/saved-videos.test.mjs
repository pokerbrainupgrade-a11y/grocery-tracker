import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {seed} from '../model.js';
import {FACEBOOK_RECIPES} from '../facebook-recipes.js';
import {documentFixture} from './dom-fixture.mjs';
import {IDBFactory} from 'fake-indexeddb';
import {openLocalStore} from '../local-storage.js';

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
