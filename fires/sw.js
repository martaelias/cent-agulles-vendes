const CACHE='cent-agulles-fires-v2.0';
const ASSETS=['./','./index.html','./manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(a=>new Request(a,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('cent-agulles-fires-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),scope=new URL(self.registration.scope);if(e.request.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;e.respondWith(caches.open(CACHE).then(async c=>{if(e.request.mode==='navigate'){try{const r=await fetch(e.request);if(r.ok)return r;return await c.match('./index.html')||r}catch(err){return await c.match('./index.html')||Response.error()}}return await c.match(e.request)||fetch(e.request)}))});
