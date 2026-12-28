// Generato da build.mjs: tiene una copia dell'app per usarla senza rete.
const C='costo-stampa-db27c8ba26',F=["./","icona-180.png","icona-192.png","icona-512.png","icona-mask.png","index.html","inter.woff2","manifest.webmanifest","pwa.js","three.min.js"];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('costo-stampa-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
