// Painel restrito: guarda só a "casca" da página (sem nenhum dado). Dados e login vão sempre pela rede (Supabase),
// nunca ficam em cache. Rede primeiro; o cache serve só se estiver sem internet.
const CACHE = "painel-v4";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.origin !== self.location.origin) return; // Supabase e CDN: sempre direto na rede
  e.respondWith(
    fetch(r, { cache: "no-store" })
      .then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(ch => ch.put(r, c)); } return res; })
      .catch(() => caches.match(r).then(h => h || caches.match("./index.html")))
  );
});
