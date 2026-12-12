const CACHE = 'sayonara-v46';   // 更新を反映したいときは v2, v3... と上げる
const FILES = ['./', './index.html', './style.css', './manifest.json', './Honoka_Shin_Mincho_L.otf', './icon.png', './door.png', './tofate.png', './fate.png', './apple.png', './mug.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// ネットワーク優先。つながらないときだけ保存したものを使う(オフラインでも動く)
// ※音声ファイルやRangeリクエストはiOS Safari等で再生不良になるためSWを素通りさせる
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (event.request.headers.has('range') || /\.(mp3|m4a|wav|ogg)(\?|$)/i.test(event.request.url)) return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});