// Service worker de « Ma 4ème année primaire » — version 1.5.1
// Rôle unique : faire fonctionner le jeu hors ligne. Il ne met en cache que les fichiers du jeu
// (même origine). Les recherches de la Bibliothèque (Vikidia/Wikipédia) ne sont jamais mises en cache.
const CACHE="ma-4e-annee-1.5.1";
const FICHIERS=["./","index.html","app.css","app.js","manifest.webmanifest","confidentialite.html",
 "icones/icone-192.png","icones/icone-512.png","icones/icone-masquable-512.png","icones/icone-1024.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHIERS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
 if(e.request.method!=="GET"||u.origin!==self.location.origin)return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(rep=>{
  if(rep.ok&&rep.type==="basic"){const copie=rep.clone();caches.open(CACHE).then(c=>c.put(e.request,copie))}return rep}).catch(()=>caches.match("index.html"))))});
