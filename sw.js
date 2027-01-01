/* Guarda o site no aparelho para abrir sem internet.
   - Páginas: rede primeiro com limite de espera; sem rede, usa a cópia guardada.
   - Arquivos versionados (?v=): cópia guardada primeiro; a versão na URL e o
     precache a cada nova versão deste arquivo garantem a atualização.
   - Demais arquivos do próprio site: cópia guardada e atualização em segundo plano. */
const VERSAO = "estudos-v27";
const ARQUIVOS = [
  "/", "/manifest.webmanifest", "/modos.css?v=10", "/modos.js?v=4", "/home.js?v=4",
  "/icons/icon.svg", "/icons/maskable.svg",
  "/cdl/",
  "/cdl/dados.js?v=5", "/cdl/extra.js?v=8", "/cdl/visual.js?v=10", "/cdl/termos.js?v=1", "/cdl/flashcards.js?v=2", "/cdl/app.js?v=22"
];

self.addEventListener("install", e => {
  /* Ativação atômica: pré-cache completo ou a versão anterior continua
     valendo. Nunca trocar um cache bom por um quebrado. */
  e.waitUntil((async () => {
    const respostas = await Promise.all(ARQUIVOS.map(async u => {
      const r = await fetch(u, { cache: "no-cache" });
      if (!r.ok) throw new Error(u + " " + r.status);
      return [u, r];
    }));
    const c = await caches.open(VERSAO);
    for (const [u, r] of respostas) await c.put(u, r);
    await self.skipWaiting();
  })().catch(async err => {
    console.warn("Pré-cache incompleto, mantendo a versão anterior:", err && err.message);
    await caches.delete(VERSAO);
    throw err;
  }));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

function guardar(e, req, res) {
  if (!res || !res.ok) return res;
  const copia = res.clone();
  e.waitUntil(caches.open(VERSAO).then(k => k.put(req, copia)).catch(() => {}));
  return res;
}

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const url = new URL(r.url);
  if (url.origin !== location.origin) return;

  /* Navegação: rede primeiro, mas sem travar em rede lenta. */
  if (r.mode === "navigate") {
    const rede = fetch(r, { cache: "no-cache" }).then(res => {
      if (!res.ok) return caches.match(r, { ignoreSearch: true })
        .then(m => m || caches.match(url.pathname.startsWith("/cdl") ? "/cdl/" : "/"))
        .then(m => m || res);
      return guardar(e, r, res);
    });
    const limite = new Promise((_, rejeita) => setTimeout(rejeita, 2500));
    e.respondWith(Promise.race([rede, limite]).catch(() =>
      caches.match(r, { ignoreSearch: true })
        .then(m => m || caches.match(url.pathname.startsWith("/cdl") ? "/cdl/" : "/"))
        .then(m => m || rede)));
    return;
  }

  /* Versionados: cópia primeiro (a URL muda quando o arquivo muda). */
  if (url.searchParams.has("v")) {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => guardar(e, r, res))));
    return;
  }

  /* Resto do próprio site: cópia primeiro, atualizando em segundo plano. */
  e.respondWith(caches.match(r).then(m => {
    const rede = fetch(r, { cache: "no-cache" }).then(res => guardar(e, r, res)).catch(() => m);
    e.waitUntil(rede.catch(() => {}));
    return m || rede;
  }));
});
