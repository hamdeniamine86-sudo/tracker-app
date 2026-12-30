// Offline app shell. Supabase requests are never cached.
const C='mp-v5',A=['./','index.html','profile.html','styles.css','app.js','profile.js','ui.js','config.js','manifest.webmanifest','icon-192.png','https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.57.4/dist/umd/supabase.js'];
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>skipWaiting()));
self.onactivate=e=>e.waitUntil(clients.claim());
self.onfetch=e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||(u.origin!==location.origin&&!/jsdelivr|fonts\.g/.test(u.host)))return;
 e.respondWith(caches.open(C).then(async c=>{
  const hit=await c.match(r);
  const net=fetch(r).then(n=>{if(n.ok)c.put(r,n.clone());return n});
  if(hit){e.waitUntil(net.catch(()=>{}));return hit}
  return net;
 }));
};
