// 수라일미 웨이팅 알림
self.addEventListener('install',function(){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
self.addEventListener('push',function(e){var d={};try{d=e.data.json();}catch(x){}
 e.waitUntil(self.registration.showNotification(d.title||'수라일미 웨이팅',{body:d.body||'순서를 확인해 주세요.',tag:'evw',renotify:true,requireInteraction:true,vibrate:[400,200,400,200,400],data:{url:d.url||'./'}}));});
self.addEventListener('notificationclick',function(e){e.notification.close();var u=new URL(e.notification.data.url,self.registration.scope).href;
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(a){for(var i=0;i<a.length;i++){var p=new URL(a[i].url).pathname;if(p==='/'||/\/index\.html$/.test(p))return a[i].focus();}return self.clients.openWindow(u);}));});
