/* eslint-disable no-undef */
importScripts("https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyAVZYQD6u1p0f2hP_L322SenWnbUnxUZgk",
  authDomain: "porsenigama-2025.firebaseapp.com",
  projectId: "porsenigama-2025",
  storageBucket: "porsenigama-2025.firebasestorage.app",
  messagingSenderId: "758909839757",
  appId: "1:758909839757:web:5871deacd4fe895ccdb5c4",
  measurementId: "G-0SFKB0X1XY",
});

const messaging = firebase.messaging();

// Handle notification click - prevent default and force redirect
self.addEventListener("notificationclick", (event) => {
  console.log("[firebase-messaging-sw.js] Notification clicked:", event);

  // Prevent default behavior
  event.preventDefault();
  event.notification.close();

  // Get the base path from the current origin and known path
  const basePath = "/2025/porsenigama";
  const targetUrl = `${self.location.origin}${basePath}`;

  event.waitUntil(
    clients
      .matchAll({
        type: "window",
        includeUncontrolled: true,
      })
      .then((clientList) => {
        // Check if there's already a client (tab) with the target URL or base domain
        for (const client of clientList) {
          if (client.url.includes(basePath) && "focus" in client) {
            return client.focus();
          }
        }

        // If no existing tab, open a new one
        if (clients.openWindow) {
          return clients.openWindow(targetUrl);
        }
      })
      .catch((error) => {
        console.error("Error handling notification click:", error);
      }),
  );
});
