import {KEY,migrate,seed,validate} from './model.js';

export const LOCAL_DB='grocery-tracker-v8';
export const LEGACY_KEY=KEY;

export async function openLocalStore(factory=globalThis.indexedDB,name=LOCAL_DB){
 if(!factory)throw Error('IndexedDB is unavailable. Enable browser storage to save your groceries.');
 const db=await new Promise((resolve,reject)=>{const request=factory.open(name,1);request.onupgradeneeded=()=>request.result.createObjectStore('device');request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);request.onblocked=()=>reject(Error('Close older Grocery Tracker tabs to update local storage.'));});
 const run=(mode,action)=>new Promise((resolve,reject)=>{const tx=db.transaction('device',mode),store=tx.objectStore('device');let request;try{request=action(store);}catch(error){tx.abort();reject(error);return;}tx.oncomplete=()=>resolve(request?.result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||Error('Local storage transaction aborted.'));});
 return {get:key=>run('readonly',s=>s.get(key)),put:(key,value)=>run('readwrite',s=>s.put(value,key)),close:()=>db.close()};
}

export async function createLocalStore({factory=globalThis.indexedDB,storage=globalThis.localStorage}={}){
 const db=await openLocalStore(factory),saved=await db.get('snapshot');
 let state,needsMigration=false,legacy=null;
 if(saved){state=saved.state;validate(state);}
 else {
  const raw=storage?.getItem(LEGACY_KEY);
  if(raw){legacy=migrate(JSON.parse(raw));state=legacy;needsMigration=true;}
  else state=seed();
 }
 let writing=Promise.resolve();
 const persist=next=>{validate(next);const snapshot={state:structuredClone(next),migration:'complete',connected:false};writing=writing.then(()=>db.put('snapshot',snapshot));return writing;};
 const controller={state,get needsMigration(){return needsMigration;},get legacy(){return legacy;},commit(next){this.state=structuredClone(next);return persist(this.state);},async confirmMigration(next){if(!needsMigration)return this.state;await persist(next);this.state=structuredClone(next);needsMigration=false;legacy=null;return this.state;},async importBackup(next){validate(next);await persist(next);this.state=structuredClone(next);needsMigration=false;legacy=null;return this.state;},flush:()=>writing,close:()=>db.close()};
 if(!saved&&!needsMigration)await persist(state);
 return controller;
}
