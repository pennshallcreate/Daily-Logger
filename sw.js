'use strict';
const prefix='daily-logger-static-';
const cacheName=prefix+'b3494e8a5958';
const assets=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const allowed=new Set(assets.map(path=>new URL(path,self.registration.scope).href));
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(assets)));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(names=>Promise.all(names.filter(n=>n.startsWith(prefix)&&n!==cacheName).map(n=>caches.delete(n)))));
});
self.addEventListener('fetch',event=>{
  if (event.request.method!=='GET'||!allowed.has(event.request.url)) return;
  event.respondWith(caches.open(cacheName).then(cache=>cache.match(event.request)).then(hit=>hit||fetch(event.request)));
});
