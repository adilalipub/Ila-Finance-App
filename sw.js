self.addEventListener("install", function(e){
  self.skipWaiting();
});
self.addEventListener("activate", function(e){
  e.waitUntil(self.clients.claim());
});
self.addEventListener("fetch", function(e){
  // Pass-through: always go to the network. This service worker exists only
  // so the browser treats this page as an installable app.
});
