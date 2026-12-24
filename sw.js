const ROOT=new URL('./',self.location.href).href;
const PREFIX='4dtaxi-shell-'+ROOT+'-';
const CACHE='4dtaxi-shell-candidate18-test';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./index.html','./icon.png','./data/region-grid.json'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==self.location.origin)return;const nav=r.mode==='navigate'&&(u.pathname===new URL(ROOT).pathname||u.pathname===new URL('index.html',ROOT).pathname);const asset=['icon.png','data/region-grid.json'].some(p=>u.href===new URL(p,ROOT).href);if(nav||asset)e.respondWith(caches.open(CACHE).then(async c=>{const saved=await c.match(nav?'./index.html':r);if(saved)return saved;return fetch(r)}));});
