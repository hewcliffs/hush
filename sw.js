// Saves the whole app on the device so it works offline.
// After changing any file, bump V so phones pick up the new version.
const V='hush-v1';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png','apple-touch-icon.png']
  .concat(['birds','bowl','cafe','campfire','chimes','city','clock','crickets','frogs','keys','library','purr','river','storm','tent','train','trees','waves','window'].map(i=>'sounds/'+i+'.mp3'));
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>!k.startsWith(V)).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    // sounds never change: straight from the saved copy
    if(u.pathname.includes('/sounds/')){e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)));return}
    // the page itself: open the saved copy instantly, refresh it in the background for next time
    e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(m=>{
      const net=fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}).catch(()=>m);
      return m||net})));
    return;
  }
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.open(V+'-fonts').then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{c.put(r,res.clone());return res}))));
  }
});
