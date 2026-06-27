const CACHE_NAME = 'drilling-store-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.png'
];

// সার্ভিস ওয়ার্কার ইনস্টল এবং ফাইল ক্যাশিং
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// অফলাইন বা অনলাইন রিকোয়েস্ট হ্যান্ডলিং
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => {
      return res || fetch(e.request);
    })
  );
});
