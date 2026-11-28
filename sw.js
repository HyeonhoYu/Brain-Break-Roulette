/* Offline cache for Brain Break Roulette */
const CACHE = "bbr-v3";
const FILES = [
  "./",
  "index.html",
  "style.css",
  "data.js",
  "i18n.js",
  "app.js",
  "manifest.json",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "img/ayla-badminton.webp",
  "img/ayla-board.webp",
  "img/ayla-stand.webp",
  "img/ayla-volley.webp",
  "img/dan-clap.webp",
  "img/dan-highfive.webp",
  "img/dan-stand.webp",
  "img/dan-stopwatch.webp",
  "img/jordan-dribble.webp",
  "img/jordan-squat.webp",
  "img/jordan-stand.webp",
  "img/jordan-whistle.webp",
  "img/kim-megaphone.webp",
  "img/kim-overhead.webp",
  "img/kim-ready.webp",
  "img/kim-stand.webp",
  "img/liam-medball.webp",
  "img/liam-run.webp",
  "img/liam-squat.webp",
  "img/liam-stand.webp",
  "img/mei-baton.webp",
  "img/mei-catch.webp",
  "img/mei-stand.webp",
  "img/mei-tennis.webp",
  "img/nia-clap.webp",
  "img/nia-jumprope.webp",
  "img/nia-stand.webp",
  "img/nia-tape.webp",
  "img/priya-sidestretch.webp",
  "img/priya-stand.webp",
  "img/priya-whistle.webp",
  "img/priya-yoga.webp",
  "img/raj-cones.webp",
  "img/raj-flag.webp",
  "img/raj-knee.webp",
  "img/raj-stand.webp",
  "img/sofia-hoop.webp",
  "img/sofia-kick.webp",
  "img/sofia-plank.webp",
  "img/sofia-stand.webp"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// Network first for the app files so updates show up, cache as backup when offline
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then((res) => {
      if (res && res.ok && (e.request.url.startsWith(self.location.origin) || e.request.url.includes("fonts.g"))) {
        const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match(e.request).then((r) => r || caches.match("index.html")))
  );
});
