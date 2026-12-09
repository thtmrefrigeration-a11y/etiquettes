const V='thtm-etq-18';
const FILES=["./","./index.html","./fonts.css","./html2canvas.min.js","./jspdf.umd.min.js","./manifest.webmanifest","./icon-180.png","./icon-192.png","./icon-512.png","./fonts/barlow-condensed-latin-500-normal.woff2","./fonts/barlow-condensed-latin-600-normal.woff2","./fonts/barlow-condensed-latin-700-normal.woff2","./fonts/barlow-condensed-latin-800-normal.woff2","./fonts/barlow-latin-400-normal.woff2","./fonts/barlow-latin-500-normal.woff2","./fonts/barlow-latin-600-normal.woff2","./fonts/barlow-latin-700-normal.woff2","./fonts/rubik-latin-700-normal.woff2","./fonts/rubik-latin-800-normal.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const nav=e.request.mode==='navigate';
  // cache d'abord (instantané hors ligne), mise à jour en arrière-plan
  if(nav){e.respondWith(caches.match('./index.html').then(c=>{const n=fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(V).then(x=>x.put('./index.html',k))}return r}).catch(()=>c);return c||n}));return}
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
});
