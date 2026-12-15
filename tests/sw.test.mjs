import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';

// Runs sw.js against a fake network and a fake cache, so the fetch order is tested, not its wording.
async function worker({online=true,cached={},network={}}){
 const handlers={},store=new Map(Object.entries(cached)),puts=[];
 const cache={match:async k=>store.get(typeof k==='string'?k:k.url),put:async(k,v)=>{store.set(k.url,v);puts.push(k.url);},addAll:async()=>{}};
 const self={addEventListener:(t,f)=>{handlers[t]=f;},location:{origin:'https://x.test'},skipWaiting:()=>{},clients:{claim:()=>{}}};
 const caches={open:async()=>cache,match:async(k,o)=>cache.match(k,o),keys:async()=>[],delete:async()=>true};
 const fetch=async req=>{if(!online)throw TypeError('offline');const body=network[req.url];if(body===undefined)return {ok:false,status:404,type:'basic',clone(){return this;}};return {ok:true,status:200,type:'basic',body,clone(){return {...this};}};};
 vm.runInNewContext(await readFile(new URL('../sw.js',import.meta.url),'utf8'),{self,caches,fetch,URL,Response:{error:()=>({error:true})},Promise});
 const get=async(url,mode='no-cors')=>{let p,waits=[];handlers.fetch({request:{url,method:'GET',mode},respondWith:x=>{p=x;},waitUntil:x=>waits.push(x)});const res=await p;await Promise.all(waits);return res;};
 return {get,store,puts};
}

// Failure caught: a cache-first worker that keeps serving the old app after a new version is published.
test('the service worker serves the network copy first and refreshes the cache with it',async()=>{
 const sw=await worker({cached:{'https://x.test/app.js':{body:'old'}},network:{'https://x.test/app.js':'new'}});
 assert.equal((await sw.get('https://x.test/app.js')).body,'new');
 assert.equal(sw.store.get('https://x.test/app.js').body,'new');
});

// Failure caught: the app failing to open offline, or a photo seen once not being kept for offline cooking.
test('offline, the service worker answers from the cache; a page load falls back to index.html',async()=>{
 const online=await worker({network:{'https://x.test/recipe-photos/hero/a.jpg':'jpg'}});
 await online.get('https://x.test/recipe-photos/hero/a.jpg');assert.ok(online.puts.includes('https://x.test/recipe-photos/hero/a.jpg'),'first view is cached');
 const sw=await worker({online:false,cached:{'https://x.test/app.js':{body:'cached'},'./index.html':{body:'shell'}}});
 assert.equal((await sw.get('https://x.test/app.js')).body,'cached');
 assert.equal((await sw.get('https://x.test/meals?x=1','navigate')).body,'shell');
 assert.deepEqual(await sw.get('https://x.test/missing.js'),{error:true});
});
