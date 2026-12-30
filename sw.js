const V="hacklab-v10",F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("hacklab-")&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok||n.type==="opaque"){const k=n.clone();caches.open(V).then(c=>c.put(e.request,k))}return n})))});
