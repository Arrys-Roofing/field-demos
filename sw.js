'use strict';
const C='jdl-demo-5d8bff41e058', PRE=["index.html","three.min.js","shingle-simple/index.html","shingle-medium/index.html","shingle-complex/index.html","tile-simple/index.html","tile-medium/index.html","tile-complex/index.html","metal-simple/index.html","metal-medium/index.html","metal-complex/index.html","tpo-commercial/index.html","tpo-residential/index.html","metal-flat-solar/index.html","deck-door/index.html","gutters/index.html"], WAIT=4000;
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(PRE.map(u=>fetch(u,{cache:'reload'}).then(r=>{if(r.ok)return c.put(new URL(u,self.registration.scope).href,r)}).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('jdl-demo-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);if(u.origin!==location.origin)return;
  let p=u.pathname;if(p.endsWith('/'))p+='index.html';const key=new URL(p,location.origin).href;if(!key.startsWith(self.registration.scope))return;
  if(/\/three\.min\.js$/.test(p)){e.respondWith(caches.open(C).then(c=>c.match(key).then(r=>r||fetch(key).then(n=>{if(n.ok)c.put(key,n.clone());return n}))));return}
  if(!/\.html$/.test(p))return;
  e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(key);
    const net=fetch(key,{cache:'no-cache'}).then(async n=>{if(!n.ok)throw Error('http '+n.status);const b=await n.arrayBuffer(),h={'content-type':n.headers.get('content-type')||'text/html; charset=utf-8'};await c.put(key,new Response(b,{headers:h}));return new Response(b,{headers:h})});
    if(!old)return net.catch(()=>new Response('<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font:17px system-ui;background:#111214;color:#ECEBE6;padding:24px">No connection, and this page hasn\u2019t been saved on this device yet. Open it once with a connection.</body>',{status:503,headers:{'content-type':'text/html; charset=utf-8'}}));
    return Promise.race([net,new Promise(r=>setTimeout(()=>r(old),WAIT))]).catch(()=>old)})())});
