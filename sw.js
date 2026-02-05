// Service Worker für Phoenix Contact Arena PWA
// Auto-Update bei GitHub Push

const CACHE_NAME = 'arena-light-v1.0.0';
const urlsToCache = [
    './',
    './index.html',
    './style.css',
    './app.js',
    './manifest.json',
    './icons/icon-192.png',
    './icons/icon-512.png',
    './arena-grundriss.jpg'
];

// Installation
self.addEventListener('install', (event) => {
    console.log('🔧 Service Worker: Installing...');
    
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('📦 Service Worker: Caching files');
                return cache.addAll(urlsToCache);
            })
            .then(() => {
                console.log('✅ Service Worker: Installed');
                return self.skipWaiting();
            })
    );
});

// Aktivierung
self.addEventListener('activate', (event) => {
    console.log('🚀 Service Worker: Activating...');
    
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('🗑️ Service Worker: Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(() => {
            console.log('✅ Service Worker: Activated');
            return self.clients.claim();
        })
    );
});

// Fetch - Network First, dann Cache (für Auto-Update)
self.addEventListener('fetch', (event) => {
    event.respondWith(
        fetch(event.request)
            .then((response) => {
                // Erfolgreiche Netzwerk-Antwort: Cache aktualisieren
                if (response && response.status === 200) {
                    const responseToCache = response.clone();
                    
                    caches.open(CACHE_NAME).then((cache) => {
                        cache.put(event.request, responseToCache);
                    });
                }
                
                return response;
            })
            .catch(() => {
                // Netzwerk-Fehler: Aus Cache laden
                return caches.match(event.request).then((response) => {
                    if (response) {
                        console.log('📦 Service Worker: Serving from cache:', event.request.url);
                        return response;
                    }
                    
                    // Fallback für HTML-Seiten
                    if (event.request.headers.get('accept').includes('text/html')) {
                        return caches.match('./index.html');
                    }
                });
            })
    );
});

// Background Sync (für Offline-Daten)
self.addEventListener('sync', (event) => {
    if (event.tag === 'sync-light-values') {
        console.log('🔄 Service Worker: Background Sync');
        event.waitUntil(syncLightValues());
    }
});

async function syncLightValues() {
    // Hier würden Offline-Daten synchronisiert werden
    console.log('🔄 Syncing offline data...');
}

// Push Notifications (optional für Updates)
self.addEventListener('push', (event) => {
    const data = event.data ? event.data.json() : {};
    const title = data.title || 'Arena Update';
    const options = {
        body: data.body || 'Neue Version verfügbar',
        icon: './icons/icon-192.png',
        badge: './icons/icon-192.png',
        vibrate: [200, 100, 200]
    };
    
    event.waitUntil(
        self.registration.showNotification(title, options)
    );
});

// Message Handler (für manuelle Updates)
self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
    
    if (event.data && event.data.type === 'CHECK_UPDATE') {
        event.waitUntil(
            self.registration.update().then(() => {
                event.ports[0].postMessage({ updated: true });
            })
        );
    }
});