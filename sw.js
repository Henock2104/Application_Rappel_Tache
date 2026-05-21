const CACHE_NAME = 'frameflow-v1';
const ASSETS = [
  './',
  './index.html',
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});

// Gestionnaire d'affichage de la notification avec texte forcé
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SHOW_NOTIFICATION') {
    
    const title = `🚨 ALERTE : ${event.data.title.toUpperCase()}`;
    const options = {
      body: "Cliquez pour ouvrir l'application et couper l'alarme.",
      icon: 'https://cdn-icons-png.flaticon.com/512/906/906334.png',
      vibrate: [300, 100, 300, 100, 400], // Vibration forte
      data: { url: './index.html' }, // Permet de réouvrir l'app au clic
      tag: 'mission-alarm', // Évite d'empiler les notifications si plusieurs sonnent en même temps
      renotify: true,
      requireInteraction: true // Reste visible tant qu'on ne clique pas dessus
    };

    self.registration.showNotification(title, options);
  }
});

// Optionnel : Permet de rouvrir la PWA quand l'utilisateur clique sur la notification
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window' }).then((clientList) => {
      for (const client of clientList) {
        if (client.url && 'focus' in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow('./index.html');
    })
  );
});
