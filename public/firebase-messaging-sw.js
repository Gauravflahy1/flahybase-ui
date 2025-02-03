importScripts(
  "https://www.gstatic.com/firebasejs/9.17.2/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/9.17.2/firebase-messaging-compat.js"
);

// Initialize the Firebase app in the service worker by passing in the config
const firebaseConfig = {
  apiKey: "AIzaSyB99_gjUCEo3GsIVWD_sA9E2flywk1x7XY",
  databaseURL: "https://flahybase-c0391.firebaseio.com",
  authDomain: "flahybase-c0391.firebaseapp.com",
  projectId: "flahybase-c0391",
  storageBucket: "flahybase-c0391.firebasestorage.app",
  messagingSenderId: "274986816718",
  appId: "1:274986816718:web:b9a10f27d4d9b262c32c9f",
  measurementId: "G-DV2EZ64M62"
};

firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

// Handle background messages (optional)
messaging.onBackgroundMessage((payload) => {
  console.log("Received background message", payload);
  // Customize notification
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: payload.notification.icon,
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
