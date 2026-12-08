const V='v2';
const CACHE='eq-paper-'+V;
const ASSETS=['./','./index.html','./app.js',
'./1-r01.jpg','./2-r02.jpg','./3-r03.jpg','./4-r04.jpg','./5-r05.jpg','./6-r06.jpg',
'./7-r07.jpg','./8-r08.jpg','./9-r09.jpg','./10-r10.jpg','./11-r11.jpg','./12-r12.jpg'];

self.addEventListener('install',e=>{
  e.waitUntil((async()=>{
    const c=await caches.open(CACHE);
    await Promise.all(ASSETS.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message',e=>{
  if(e.data==='skip') self.skipWaiting();
});

async function networkFirst(req){
  const c=await caches.open(CACHE);
  try{
    const res=await fetch(req);
    if(res && res.ok) c.put(req,res.clone());
    return res;
  }catch(err){
    const hit=await c.match(req,{ignoreSearch:true});
    if(hit) return hit;
    const idx=await c.match('./index.html');
    if(idx) return idx;
    throw err;
  }
}

self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET') return;
  const url=new URL(req.url);
  if(url.origin!==location.origin) return;
  if(req.mode==='navigate' || url.pathname.endsWith('/app.js') || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/')){
    e.respondWith(networkFirst(req));
    return;
  }
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    const hit=await c.match(req,{ignoreSearch:true});
    if(hit){
      fetch(req).then(res=>{ if(res && res.ok) c.put(req,res.clone()); }).catch(()=>{});
      return hit;
    }
    try{
      const res=await fetch(req);
      if(res && res.ok) c.put(req,res.clone());
      return res;
    }catch(err){ throw err; }
  })());
});
