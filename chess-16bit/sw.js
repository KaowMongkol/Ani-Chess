'use strict';

// shortcut: manual precache list; bump CACHE_NAME and append new sprites here when adding skins
const CACHE_NAME = 'chess16-pwa-v3';

const PRECACHE_URLS = [
  './',
  './index.html',
  './richman.html',
  './manifest.json',
  './chess.js',
  './skins.js',
  './themes.js',
  './cutin.js',
  './richman.js',
  './pwa.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './skins/barbatos-lupus-rex.png',
  './skins/barbatos.png',
  './skins/crimson-wing.png',
  './skins/eva-01.png',
  './skins/kanae.png',
  './skins/kanao.png',
  './skins/makima.png',
  './skins/reze.png',
  './skins/shinobu.png',
  './skins/violet-evergarden.png',
  './skins/zero-two-true-apus.png',
  './skins/zero-two.png'
];

if (typeof self !== 'undefined' && typeof self.addEventListener === 'function') {
  self.addEventListener('install', (event) => {
    event.waitUntil(
      caches.open(CACHE_NAME)
        .then((cache) => cache.addAll(PRECACHE_URLS))
    );
  });

  self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
      self.skipWaiting();
    }
  });

  self.addEventListener('activate', (event) => {
    event.waitUntil(
      caches.keys()
        .then((keys) => Promise.all(
          keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
        ))
        .then(() => self.clients.claim())
    );
  });

  self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;

    const url = new URL(req.url);
    if (url.origin !== self.location.origin) return;

    // Cache-first for static sprite/icon PNGs so offline art loads instantaneously
    if (url.pathname.endsWith('.png')) {
      event.respondWith(
        caches.match(req, { ignoreSearch: true }).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((res) => {
            if (res && res.ok) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
            }
            return res;
          });
        })
      );
      return;
    }

    // Network-first with cache fallback for HTML/JS/JSON so online updates apply immediately
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() =>
          caches.match(req, { ignoreSearch: true }).then((cached) => {
            if (cached) return cached;
            if (req.mode === 'navigate') {
              return caches.match('./index.html');
            }
            return undefined;
          })
        )
    );
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CACHE_NAME, PRECACHE_URLS };
}
