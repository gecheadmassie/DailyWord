// Daily Word service worker: offline support + reminder notifications.
// Change VERSION whenever you upload a new index.html or verses.js, so phones pick up the update.
const VERSION = 'dailyword-v7';
importScripts('verses.js');
const CORE = ['./', './index.html', './verses.js', './config.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png', './dw-sans-400.woff2', './dw-sans-600.woff2', './dw-sans-800.woff2', './dw-serif-eth-700.woff2', './dw-serif-400.woff2', './dw-serif-400i.woff2', './dw-serif-700.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin && !/fonts\.(googleapis|gstatic)\.com$/.test(new URL(req.url).hostname)) return;
  if (req.mode === 'navigate' || /\/(verses|config)\.js$/.test(new URL(req.url).pathname)) {
    // Pages and data: network first (so updates arrive), saved copy when offline.
    e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req.mode === 'navigate' ? './index.html' : req, copy)); return r; })
      .catch(() => caches.match(req.mode === 'navigate' ? './index.html' : req)));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return r;
  })));
});

// Saved on this phone by the app: name and language for the greeting.
async function prefs() {
  try { const r = await (await caches.open('dw-prefs')).match('./prefs.json'); return r ? await r.json() : {}; } catch (_) { return {}; }
}

// A reminder arrives from the server: { t: "15:00", k: 'v' verse | 'p' prayer, a: 1 alarm style, i: position in the day, l: language }
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) {}
  e.waitUntil(prefs().then(p => {
    // Greeting and prayer follow the phone's local time at the moment the notification arrives.
    const now = new Date(), hhmm = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    const r = { t: hhmm, k: d.k === 'p' ? 'p' : 'v', i: d.i || 0 };
    const n = dwNote(r, p.l || d.l || 'b', p.name || '', new Date());
    const alarm = !!d.a;
    return self.registration.showNotification(n.title, {
      body: n.body, icon: 'icon-192.png', badge: 'icon-192.png', tag: n.tag, renotify: true,
      requireInteraction: alarm,                       // alarm style: stays on screen until tapped
      vibrate: alarm ? [500, 250, 500, 250, 900, 250, 500] : [180, 80, 180],
      data: { url: n.url },
      actions: [{ action: 'open', title: r.k === 'p' ? '🙏 ጸልይ · Pray' : '📖 አንብብ · Read' }, { action: 'amen', title: '✓ አሜን · Amen' }]
    });
  }));
});

// Tapping a reminder opens the app at that verse or prayer. "Amen" just closes it.
self.addEventListener('notificationclick', e => {
  e.notification.close();
  if (e.action === 'amen') return;
  const url = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) if ('focus' in c) { c.navigate(url); return c.focus(); }
    return clients.openWindow(url);
  }));
});
