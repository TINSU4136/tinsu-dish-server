importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyCikSqNK6WbATyR4IVaF08prGNhDGSW_9gl",
  authDomain: "tinsu-dish-and-server.firebaseapp.com",
  projectId: "tinsu-dish-and-Server",
  messagingSenderId: "820987914964",
  appId: "1:820987914964:web:f32b01f17adf9ee7b9e941"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "TINSU Dish and Server";
  const options = {
    body: payload.notification?.body || "You have a new customer order.",
    icon: "/favicon.ico"
  };

  self.registration.showNotification(title, options);
});
