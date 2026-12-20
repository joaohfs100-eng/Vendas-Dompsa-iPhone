const CACHE = "vendas-dompsa-pwa-v3";
const ARQUIVOS = ["./", "index.html", "manifest.webmanifest",
  "icone-180.png", "icone-192.png", "icone-512.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(chaves => Promise.all(
    chaves.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(resposta => {
      const copia = resposta.clone();
      caches.open(CACHE).then(c => c.put(e.request, copia));
      return resposta;
    }).catch(() => caches.match(e.request).then(r => r || caches.match("index.html")))
  );
});
