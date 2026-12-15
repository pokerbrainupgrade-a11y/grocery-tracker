const CACHE='grocery-v11-guided-cards';const ASSETS=['./units.js','./match-rules.js','./inventory-model.js','./inventory-view.js','./planner-schema.js','./planner-engine.js','./planner-integration.js','./planner-view.js','./local-storage.js','./guide-model.js','./cook-session.js','./cook-view.js','./glossary.js','./photo-credits.js','./guides/index.js','./guides/healthy.js','./guides/aip.js','./guides/family.js','./guides/starter.js','./','./index.html','./styles.css','./app.js','./recipe-art.js','./recipe-view.js','./recipe-photos/meals-atlas-a-v7.png','./recipe-photos/meals-atlas-b-v7.png','./ui.js','./model.js','./recipe-model.js','./starter-recipes.js','./healthy-recipes.js','./aip-recipes.js','./facebook-recipes.js','./recipe-requirements.js','./recipe-metadata.js','./family-recipes.js','./family-model.js','./family-view.js','./receipt-catalog.js','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./family-photos/pie-crust-1.jpg','./family-photos/quincy-cookies-1.jpg','./family-photos/peach-cobbler-1.jpg','./family-photos/peach-cobbler-2.jpg','./family-photos/dutch-apple-pie-1.jpg','./family-photos/white-bread-1.jpg','./family-photos/white-bread-2.jpg','./family-photos/toffee-squares-1.jpg'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('grocery-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
// Network first, so a phone picks up each new version as soon as it is online; every good response refreshes the cache
// (photos are kept the first time they are seen). Offline, the cache answers, and a page load falls back to the app shell.
self.addEventListener('fetch',event=>{
 const request=event.request;if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
 event.respondWith(fetch(request).then(response=>{
  if(response.ok&&response.type==='basic'){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(request,copy)));}
  return response;
 }).catch(()=>caches.match(request,{ignoreSearch:true}).then(hit=>hit||(request.mode==='navigate'?caches.match('./index.html'):undefined)).then(hit=>hit||Response.error())));
});
