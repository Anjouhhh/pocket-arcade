// Scope the cache to this copy of the arcade, including on subdirectory hosts.
const scope = self.registration.scope;
const prefix = 'pocket-arcade-' + scope + ':';
const version = prefix + 'v1';
const files = ['index.html','style.css','grain.svg','mark.svg','drawings.js','pixels.js','games.js','arcade.js'];
const assets = files.map(file=>new URL(file,scope).href);
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(version);
    await cache.addAll(assets.map(url=>new Request(url,{cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const name of await caches.keys()) {
      if(name.startsWith(prefix) && name!==version) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET') return;
  const url=new URL(event.request.url);
  url.search='';
  const key=url.href===scope?assets[0]:url.href;
  if(!assets.includes(key)) return;
  event.respondWith(caches.open(version).then(cache=>cache.match(key)).then(hit=>hit||fetch(event.request)));
});
