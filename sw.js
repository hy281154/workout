// 페이지는 새 버전 먼저, 안 되면 저장본. 그림과 글꼴은 저장본 먼저.
const C='workout-v1',CORE=['./','manifest.webmanifest','icon-192.png','mv/thumbs.webp','mv/stepper.webp','mv/pulldown.webp','mv/goblet.webp'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('workout-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
const put=async(q,r)=>{if(r.ok||r.type==='opaque')(await caches.open(C)).put(q,r.clone());return r};
addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET')return;
  if(q.mode==='navigate')return e.respondWith(fetch(q,{cache:'no-cache'}).then(r=>put('./',r)).catch(()=>caches.match('./')));
  if(new URL(q.url).origin!==location.origin&&!/cdn\.jsdelivr\.net/.test(q.url))return;
  e.respondWith(caches.match(q).then(h=>{const n=fetch(q).then(r=>put(q,r));if(h){e.waitUntil(n.catch(()=>{}));return h}return n}));
});
