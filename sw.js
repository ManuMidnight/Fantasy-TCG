const V='taverna-v13',CORE=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;
const u=new URL(r.url);if(r.mode=='navigate'||/\/(pack\.js|index\.html)$/.test(u.pathname)){e.respondWith(Promise.race([fetch(r),new Promise((_,j)=>setTimeout(j,2500))]).then(res=>{if(res&&res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res}).catch(()=>caches.open(V).then(c=>c.match(r,{ignoreSearch:true})).then(h=>h||new Response('',{status:504}))));return}
e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});
const net=fetch(r).then(res=>{if(res&&(res.ok||res.type=='opaque'))c.put(r,res.clone());return res}).catch(()=>null);
if(hit){net.catch(()=>0);return hit}
const res=await net;if(res)return res;
if(r.mode=='navigate')return (await c.match('./index.html'))||new Response('Offline',{status:503});
return new Response('',{status:504})}))});
