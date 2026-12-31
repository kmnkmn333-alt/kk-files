/* kk-sw CLEANUP ONLY: wipe caches, unregister. Never reloads or navigates any tab. */
const V='kk-3b9ad6264c';
self.addEventListener('install',function(){/* no skipWaiting: never takes over open tabs */});
self.addEventListener('activate',function(e){
e.waitUntil((async function(){
try{var keys = await caches.keys();await Promise.all(keys.map(function(k){return caches.delete(k);}));}catch(x){}
try{await self.registration.unregister();}catch(x){}
})());
});
self.addEventListener('fetch',function(){/* no respondWith: everything goes to the network */});