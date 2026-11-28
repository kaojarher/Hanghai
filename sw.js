// 航海霸業 Service Worker：離線快取（有網路時背景更新）
// 更新遊戲檔案後，請把 CACHE 版本號 +1。
const CACHE='hanghai-v1';
const ASSETS=['./','./index.html','./sprites.png','./manifest.webmanifest',
 './icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>{
  const net=fetch(r).then(res=>{if(res&&res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res})
   .catch(()=>hit||(r.mode==='navigate'?caches.match('./index.html'):Response.error()));
  return hit||net}))});
