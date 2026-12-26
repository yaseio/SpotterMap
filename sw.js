// карта открывается из памяти телефона, новая версия скачивается целиком и только потом заменяет старую
const C='spot-bfeb6a70',F=['./','manifest.json','icon-180.png','icon-512.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>fetch(u+'?v='+C,{cache:'reload'}).then(r=>{if(!r.ok)throw 0;return c.put(u,r)})))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>{const old=k.some(n=>n.startsWith('karta-'));return Promise.all(k.filter(n=>/^(karta|spot)-/.test(n)&&n!=C).map(n=>caches.delete(n))).then(()=>clients.claim()).then(()=>{if(old)clients.matchAll({type:'window'}).then(w=>w.forEach(q=>q.navigate(q.url).catch(()=>{})))})})));
addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
 e.respondWith(caches.open(C).then(c=>c.match(e.request.mode=='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
