// Garde l'appli sur l'appareil : elle s'ouvre tout de suite, même sans réseau.
// À chaque ouverture, compare ses fichiers à ceux du site et prend les plus récents :
// il n'y a donc rien à changer ici quand index.html ou data/ sont modifiés.
// Un fichier AJOUTÉ à l'appli doit en revanche être inscrit dans l'une des deux listes.
const PREFIXE = "uro-nephro-med3-", CACHE = PREFIXE + "1";
const TEXTES = ["./", "manifest.json", "data/uro.json", "data/neph.json", "data/npat.json"];
const FIXES = ["fonts/source-sans-3-latin.woff2", "fonts/source-sans-3-signes.woff2", "fonts/source-sans-3-grec.woff2", "fonts/yeseva-one.woff2", "fonts/caveat.woff2"];

const adresse = f => new URL(f, self.registration.scope).href;
const prendre = (liste, cache) => Promise.all(liste.map(async f => {
  const r = await fetch(adresse(f), { cache });
  if (!r.ok) throw new Error(f + " : " + r.status);
  return [adresse(f), r];
}));

self.addEventListener("install", e => e.waitUntil((async () => {
  const fichiers = await prendre([...TEXTES, ...FIXES], "reload");
  const c = await caches.open(CACHE);
  for (const [u, r] of fichiers) await c.put(u, r);
  await self.skipWaiting();
})()));

// D'autres applis partagent la même adresse : ne supprimer que ses propres anciennes versions.
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith(PREFIXE) && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

let enCours = null;
const verifier = () => enCours || (enCours = (async () => {
  const c = await caches.open(CACHE), recus = await prendre(TEXTES, "no-cache");
  let change = false;
  for (const [u, r] of recus) {
    const ancien = await c.match(u);
    if (!ancien || await ancien.text() !== await r.clone().text()) change = true;
  }
  if (change) for (const [u, r] of [...recus, ...await prendre(FIXES, "no-cache")]) await c.put(u, r);
  else for (const f of FIXES) if (!await c.match(adresse(f))) for (const [u, r] of await prendre([f], "default")) await c.put(u, r);
})().catch(() => {}).finally(() => { enCours = null; }));

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url);
  u.search = u.hash = "";
  const cle = u.href === adresse("index.html") ? adresse("./") : u.href;
  if (![...TEXTES, ...FIXES].some(f => adresse(f) === cle)) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), garde = await c.match(cle);
    if (garde) return garde;
    const r = await fetch(e.request);
    if (r.ok) await c.put(cle, r.clone());
    return r;
  })());
  if (e.request.mode === "navigate") e.waitUntil(verifier());
});

// La page demande s'il existe plus récent qu'elle ; on lui répond avec la version gardée ici.
self.addEventListener("message", e => {
  if (e.data !== "verifie") return;
  e.waitUntil((async () => {
    await verifier();
    const r = await (await caches.open(CACHE)).match(adresse("./"));
    const v = r && /VERSION="([^"]+)"/.exec(await r.text());
    if (v) e.source.postMessage({ version: v[1] });
  })());
});
