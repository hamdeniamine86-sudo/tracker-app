// Offline app shell. Supabase requests are never cached.
const C='wakti-v18',A=['./','index.html','profile.html','styles.css','app.js','i18n.js','profile.js','ui.js','health.js','extra.js','theme.js','errors.js','icon-180.png','icon-512.png','privacy.html','config.js','manifest.webmanifest','icon-192.png','https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.57.4/dist/umd/supabase.js'];
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>skipWaiting()));
self.onactivate=e=>e.waitUntil(clients.claim());
// Newest files first; the saved copy is only for offline use.
self.onfetch=e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||(u.origin!==location.origin&&!/jsdelivr|fonts\.g/.test(u.host)))return;
 e.respondWith(caches.open(C).then(async c=>{
  try{const n=await fetch(r,{cache:'no-cache'});if(n.ok)c.put(r,n.clone());return n}
  catch(err){const hit=await c.match(r);if(hit)return hit;throw err}
 }));
};
