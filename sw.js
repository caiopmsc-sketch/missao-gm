/* Service worker: deixa o app funcionando sem internet */
const CACHE = "missaogm-v1.6";
const ARQ = ["./", "./index.html", "./estilo.css", "./conteudo.js", "./base.js", "./c_por.js", "./c_leg.js", "./c_esp.js", "./app.js", "./novo.js", "./concursos.js", "./c_legis.js", "./leis.js", "./manifest.json", "./icone.svg", "./icone-192.png", "./icone-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQ))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, {cache: "no-cache"}).then(r => { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
