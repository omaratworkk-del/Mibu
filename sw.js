var V='mibu-da05c6b2',FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','plus-jakarta-sans-latin-200-normal.woff2','plus-jakarta-sans-latin-300-normal.woff2','plus-jakarta-sans-latin-500-normal.woff2','plus-jakarta-sans-latin-600-normal.woff2','plus-jakarta-sans-latin-700-normal.woff2','plus-jakarta-sans-latin-800-normal.woff2'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET')return;
 e.respondWith(caches.open(V).then(function(c){return c.match(r,{ignoreSearch:true}).then(function(hit){
  var net=fetch(r).then(function(res){if(res&&res.ok&&new URL(r.url).origin===location.origin)c.put(r,res.clone());return res}).catch(function(){return hit||(r.mode==='navigate'?c.match('index.html'):undefined)});
  return hit||net})}))});
