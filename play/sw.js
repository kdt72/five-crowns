const C='fc-542c8eeca9';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','apple-touch-icon.png','kira.webp','dante.webp',...Array.from({length:11},(_,i)=>`card_r${i}.webp`)])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('fc-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);
  if(q.method!=='GET'||q.headers.has('range')||/\.mp4$/.test(u.pathname))return;
  if(u.origin!==location.origin&&!/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
  e.respondWith(fetch(q).then(r=>{if((r.ok&&r.status===200)||r.type==='opaque'){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,k)).catch(()=>{}))}return r})
    .catch(()=>caches.match(q,{ignoreSearch:u.origin===location.origin}).then(r=>r||(q.mode==='navigate'?caches.match('./'):null)||Response.error())));
});
