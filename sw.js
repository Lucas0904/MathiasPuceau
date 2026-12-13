// Mode hors ligne : tout est mis en cache à la première visite
const CACHE = "calcul-mental-v11";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon.svg", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(FILES.map((f) => c.add(f).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin && u.hostname !== "www.gstatic.com") return; // Firestore passe en direct
  // Réseau d'abord (pour recevoir les mises à jour), cache en secours
  e.respondWith(fetch(e.request.url, { cache: "no-cache" }).then((r) => {
    const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {}); return r;
  }).catch(() => caches.match(e.request).then((m) => m || caches.match("index.html"))));
});

// Notifications push (Firebase Cloud Messaging) : message reçu même quand l'appli est fermée
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (er) { d = { notification: { title: "Calcul mental", body: e.data ? e.data.text() : "" } }; }
  const n = d.notification || {}, data = d.data || {};
  const title = n.title || data.title || "Calcul mental", body = n.body || data.body || "";
  e.waitUntil(self.registration.showNotification(title, {
    body, icon: "icon-192.png", badge: "icon-192.png", tag: data.tag || n.tag || undefined,
    data: { url: data.url || (d.fcmOptions && d.fcmOptions.link) || "./" }
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "./", self.registration.scope).href;
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
    const open = list.find((c) => "focus" in c);
    return open ? open.focus() : clients.openWindow(url);   // appli déjà ouverte : on la remet au premier plan sans la recharger
  }));
});
