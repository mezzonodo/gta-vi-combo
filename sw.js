/* Funziona anche senza rete dopo la prima apertura. Cambia VERSIONE a ogni pubblicazione. */
var VERSIONE='gvc-1.8.0';
var FILE=['./','index.html','css/stile.css?v=1.8.0','js/config.js?v=1.8.0','js/memoria.js?v=1.8.0','js/storia-dati.js?v=1.8.0','js/home.js?v=1.8.0','js/app.js?v=1.8.0','js/guida.js?v=1.8.0','js/gesti.js?v=1.8.0','js/gioco.js?v=1.8.0','css/font.css?v=1.8.0','font/barlow-condensed-latin-1.woff2','font/barlow-condensed-latin-3.woff2','font/barlow-condensed-latin-5.woff2','font/barlow-condensed-latin-7.woff2','font/barlow-condensed-latin-ext-0.woff2','font/barlow-condensed-latin-ext-2.woff2','font/barlow-condensed-latin-ext-4.woff2','font/barlow-condensed-latin-ext-6.woff2','font/inter-latin-9.woff2','font/inter-latin-ext-8.woff2','dati/dati.json','manifest.webmanifest','icone/icona-192.png','icone/icona-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(VERSIONE).then(function(c){return c.addAll(FILE);}));self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==VERSIONE;}).map(function(x){return caches.delete(x);}));}));self.clients.claim();});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  /* dati e pagina: prima la rete (cosi gli aggiornamenti arrivano), se manca la rete usa la copia */
  if(u.origin===location.origin&&(u.pathname.endsWith('dati.json')||e.request.mode==='navigate')){
    e.respondWith(fetch(e.request,{cache:'no-cache'}).then(function(r){var c=r.clone();caches.open(VERSIONE).then(function(x){x.put(e.request,c);});return r;}).catch(function(){return caches.match(e.request,{ignoreSearch:true});}));return;}
  /* resto (anche i font): prima la copia */
  e.respondWith(caches.match(e.request).then(function(m){return m||fetch(e.request).then(function(r){if(r.ok||r.type==='opaque'){var c=r.clone();caches.open(VERSIONE).then(function(x){x.put(e.request,c);});}return r;});}));
});
