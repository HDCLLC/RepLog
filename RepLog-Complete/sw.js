const CACHE='replog-v1.1';
const FILES=['./','./index.html','./style.css','./app.js','./manifest.json','./techrep-logo.png','./icon.png','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k.startsWith('replog-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// Cache a complete release together so old and new application files never mix.
self.addEventListener('fetch',e=>{let u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;
e.respondWith(caches.open(CACHE).then(async c=>{let hit=await c.match(e.request,{ignoreSearch:true});if(hit)return hit;try{return await fetch(e.request)}catch(error){if(e.request.mode==='navigate')return await c.match('./index.html');return Response.error()}}));});
