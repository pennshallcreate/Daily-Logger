'use strict';
const prefix='daymark-mobile-';
const version=prefix+'5d9ce4a3d5155c20';
const relative=['./','./index.html','./manifest.webmanifest','./app.png','./icon.png','./touch.png'];
const files=relative.map(f=>new URL(f,self.registration.scope).href);
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(version).then(cache=>cache.addAll(files.map(url=>new Request(url,{cache:'reload'})))));
});
self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    const names=await caches.keys();
    await Promise.all(names.filter(n=>n.startsWith(prefix)&&n!==version).map(n=>caches.delete(n)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  u.search='';u.hash='';
  if(!files.includes(u.href))return;
  e.respondWith((async()=>{
    const cache=await caches.open(version);
    const saved=await cache.match(u.href);
    if(saved)return saved;
    const response=await fetch(u.href);
    if(response.ok)await cache.put(u.href,response.clone());
    return response;
  })());
});
