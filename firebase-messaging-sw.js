importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyCCNAsuWVpcRA1PliMNyXX5bmzXsDd1Wqg",
  authDomain: "asc-classes-push.firebaseapp.com",
  projectId: "asc-classes-push",
  storageBucket: "asc-classes-push.firebasestorage.app",
  messagingSenderId: "513140327415",
  appId: "1:513140327415:web:2a6e0e31ea5bc4dd41e4f2"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const n = payload.notification || {};
  const d = payload.data || {};
  const title = n.title || d.title || 'ASC Classes';
  const options = {
    body: n.body || d.body || 'New update from ASC Classes',
    icon: n.icon || '/icon-192.png',
    badge: '/icon-192.png',
    tag: d.tag || 'asc-fcm-push',
    renotify: true,
    data: { url: d.url || '/' }
  };
  self.registration.showNotification(title, options);
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || '/';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const c of clients) {
        if ('focus' in c) { c.focus(); return; }
      }
      if (self.clients.openWindow) return self.clients.openWindow(targetUrl);
    })
  );
});
