self.addEventListener("fetch",e=>{if(e.request.method=="GET")e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open("hb").then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.openWindow("./"))});
