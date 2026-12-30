// 게임 파일을 폰에 담아 두어 인터넷 없이도 열리게 한다
const NAME='cat-piano-4',FILES=['./','game.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-mask.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('cat-piano-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>clients.claim())));
const keep=(q,r)=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(NAME).then(s=>s.put(q,c))}return r};
addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET')return;
  const u=new URL(q.url),home=new URL('./',location).pathname;
  if(q.mode==='navigate'&&u.origin===location.origin&&(u.pathname===home||u.pathname===home+'index.html'))e.respondWith(fetch(q).then(r=>keep('./',r)).catch(()=>caches.match('./')));
  else e.respondWith(caches.match(q).then(h=>h||fetch(q).then(r=>keep(q,r))));
});
