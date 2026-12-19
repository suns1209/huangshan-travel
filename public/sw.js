var C="hs-travel-v3";
var FILES=["./","index.html","styles.css","ledger.css","countdown.css","runtime-storage.js","overview-map.js","route-ui.js","app.js","ticket-pdf-preview.js","ledger.js","site-navigation.js","countdown.js","trip-data.json","assets/maps/templates/template-06-upland-basin.webp"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return Promise.all(FILES.map(function(f){return fetch(f,{cache:"reload"}).then(function(r){if(r.ok)return c.put(f,r)}).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var q=e.request;if(q.method!=="GET"||new URL(q.url).origin!==location.origin)return;
e.respondWith(new Promise(function(res){var done=false;
function fromCache(){return caches.match(q,{ignoreSearch:true}).then(function(m){return m||caches.match("index.html")})}
var t=setTimeout(function(){fromCache().then(function(m){if(m&&!done){done=true;res(m)}})},2500);
fetch(q).then(function(r){clearTimeout(t);var cp=r.clone();caches.open(C).then(function(c){c.put(q,cp)});if(!done){done=true;res(r)}}).catch(function(){clearTimeout(t);if(!done){done=true;fromCache().then(res)}})}))});
