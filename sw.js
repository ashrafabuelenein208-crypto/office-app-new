/* Mizan service worker: network-first للصفحة، بدون تخزين لبيانات Firebase */
const C='mizan-v1';
self.addEventListener('install',e=>{ self.skipWaiting(); });
self.addEventListener('activate',e=>{ e.waitUntil((async()=>{
  const ks=await caches.keys(); await Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)));
  await self.clients.claim(); })()); });
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET' || new URL(r.url).origin!==location.origin) return;
  e.respondWith((async()=>{
    try{
      const res=await fetch(r);
      if(res.ok && (r.mode==='navigate' || /\.(png|json)$/.test(r.url))){ const c=await caches.open(C); c.put(r,res.clone()); }
      return res;
    }catch(err){
      const m=await caches.match(r) || (r.mode==='navigate' ? await caches.match('./') : null);
      if(m) return m;
      throw err;
    }
  })());
});
