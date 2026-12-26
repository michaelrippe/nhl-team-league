var CACHE="nhl-tl-v1";
self.addEventListener("install", function(event){
  self.skipWaiting();
});
self.addEventListener("activate", function(event){
  event.waitUntil(self.clients.claim());
});
self.addEventListener("fetch", function(event){
  var req=event.request;
  if(req.method!=="GET")return;
  var url=new URL(req.url);
  if(url.origin!==self.location.origin)return;
  event.respondWith(
    fetch(req).then(function(res){
      var copy=res.clone();
      caches.open(CACHE).then(function(cache){cache.put(req, copy)});
      return res;
    }).catch(function(){
      return caches.match(req);
    })
  );
});
