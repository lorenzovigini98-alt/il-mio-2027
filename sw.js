const CACHE="ilmio2027-v35";
const ASSETS=["./avatar/points_zero.webp","./avatar/points_few.webp","./avatar/points_ready.webp","./avatar/idle.webp","./avatar/step_done.webp","./avatar/almost_goal.webp","./avatar/level_up.webp","./avatar/reward_unlocked.webp","./avatar/bonus.webp","./avatar/xp_down.webp","./avatar/bad_day.webp","./avatar/rest.webp","./avatar/workout.webp","./cibo/carbonara.jpg","./cibo/gnocchi-ragu.jpg","./cibo/lasagna-tortellini.jpg","./cibo/pasta-pesto.jpg","./cibo/pasta-ragu.jpg","./cibo/pasta-tonno-limone.jpg","./cibo/pasta-tonno.jpg","./cibo/pollo-leggero.jpg","./cibo/pollo-pane.jpg","./cibo/pollo-patate.jpg","./cibo/pollo-pure.jpg","./cibo/pollo-yogurt-grigliato.jpg","./cibo/pollo-yogurt.jpg","./cibo/polpette-pure.jpg","./avatar-icons/web/idle-256.png","./avatar-icons/web/idle-512.png","./avatar-icons/web/step_done-256.png","./avatar-icons/web/step_done-512.png","./avatar-icons/web/almost_goal-256.png","./avatar-icons/web/almost_goal-512.png","./avatar-icons/web/level_up-256.png","./avatar-icons/web/level_up-512.png","./avatar-icons/web/reward_unlocked-256.png","./avatar-icons/web/reward_unlocked-512.png","./avatar-icons/web/bonus-256.png","./avatar-icons/web/bonus-512.png","./avatar-icons/web/xp_down-256.png","./avatar-icons/web/xp_down-512.png","./avatar-icons/web/bad_day-256.png","./avatar-icons/web/bad_day-512.png","./avatar-icons/web/rest-256.png","./avatar-icons/web/rest-512.png","./avatar-icons/web/workout-256.png","./avatar-icons/web/workout-512.png","./","./index.html","./manifest.json","./bro-icon-192-v35.png","./bro-icon-512-v35.png","./bro-icon-512-maskable-v35.png","./apple-touch-icon-v35.png","./favicon-32-v35.png","./favicon-64-v35.png"];
self.addEventListener("install",e=>{
  e.waitUntil(caches.open(CACHE).then(c=>Promise.all(ASSETS.map(u=>{
    const abs=new URL(u,self.location.href).href;
    return fetch(new Request(abs,{cache:"reload"})).then(r=>{if(r&&r.ok)return c.put(u,r)}).catch(()=>{});
  }))).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",e=>{
  const req=e.request;if(req.method!=="GET")return;
  const url=new URL(req.url);if(url.origin!==self.location.origin)return;
  if(req.mode==="navigate"){
    e.respondWith(fetch(req,{cache:"no-store"}).then(res=>{if(res&&res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put("./index.html",copy))}return res}).catch(()=>caches.match("./index.html").then(r=>r||caches.match("./"))));
    return;
  }
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(hit=>hit||fetch(req,{cache:"reload"}).then(res=>{if(res&&res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}return res})));
});
