const C='qalam-v2',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','icon-maskable.png','https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>{if(e.request.method=='GET')e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
