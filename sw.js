/* Guarda o site no aparelho para abrir sem internet.
   Com internet, sempre busca a versão nova (e atualiza a cópia); sem internet, usa a cópia guardada. */
const VERSAO = "estudos-v12";
const ARQUIVOS = [
  "/", "/index.html", "/manifest.webmanifest",
  "/icons/icon.svg", "/icons/maskable.svg",
  "/icons/icon-192.png", "/icons/maskable-512.png", "/icons/apple-180.png",
  "/cdl/", "/cdl/index.html",
  "/cdl/dados.js?v=5", "/cdl/extra.js?v=7", "/cdl/visual.js?v=8", "/cdl/app.js?v=8",
  "/cdl/treino", "/cdl/prova", "/cdl/questoes", "/cdl/duelos", "/cdl/missoes", "/cdl/cartas", "/cdl/progresso", "/cdl/glossario"
];

self.addEventListener("install", e => {
  /* Um arquivo que falhar não impede os outros de ficarem guardados. */
  e.waitUntil(caches.open(VERSAO)
    .then(c => Promise.all(ARQUIVOS.map(u => fetch(u, { cache: "no-cache" }).then(r => r.ok && c.put(u, r)).catch(() => {}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const url = new URL(r.url);
  const fonte = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (url.origin !== location.origin && !fonte) return;

  /* Fontes quase nunca mudam: cópia guardada primeiro. */
  if (fonte) {
    e.respondWith(caches.open(VERSAO).then(k => k.match(r).then(m => m || fetch(r).then(res => { k.put(r, res.clone()); return res; }))));
    return;
  }
  /* Arquivos do site: rede primeiro, sem cache HTTP, e cópia guardada se estiver sem internet. */
  e.respondWith(fetch(r, { cache: "no-cache" })
    .then(res => { if (res.ok) { const c = res.clone(); caches.open(VERSAO).then(k => k.put(r, c)); } return res; })
    .catch(() => caches.match(r, { ignoreSearch: r.mode === "navigate" })
      .then(m => m || (r.mode === "navigate" ? caches.match(url.pathname.startsWith("/cdl") ? "/cdl/" : "/") : undefined))));
});
