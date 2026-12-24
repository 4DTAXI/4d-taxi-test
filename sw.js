const CACHE='4dtaxi-shell-candidate17-test';
const ROOT=new URL('./',self.location.href).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./index.html','./icon.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('4dtaxi-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==self.location.origin)return;if(r.mode==='navigate'&&(u.href===ROOT||u.href===ROOT+'index.html')){e.respondWith(fetch(r).catch(()=>caches.open(CACHE).then(c=>c.match('./index.html'))));}else if(u.href===ROOT+'icon.png'){e.respondWith(caches.open(CACHE).then(c=>c.match(r)).then(v=>v||fetch(r)));}});
