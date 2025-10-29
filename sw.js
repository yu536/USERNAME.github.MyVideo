// sw.js — офлайн сохранение
const cacheName = "video-cache-v2";
const assets = [
  "./",
  "./index.html",
  "./videos/video-1.mp4",
  "./videos/video-2.mp4",
  "./videos/video-3.mp4",
  "./videos/video-4.mp4",
  "./videos/video-5.mp4",
  "./videos/video-6.mp4",
  "./videos/video-7.mp4",
  "./videos/video-8.mp4",
  "./videos/video-9.mp4",
  "./videos/video-10.mp4",
  "./videos/video-11.mp4",
  "./videos/video-12.mp4",
  "./videos/video-13.mp4"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(cacheName).then(cache => cache.addAll(assets))
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});
