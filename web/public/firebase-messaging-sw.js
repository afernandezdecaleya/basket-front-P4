// Service worker: muestra las notificaciones cuando la web está en segundo plano
importScripts('https://www.gstatic.com/firebasejs/12.19.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/12.19.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: 'AIzaSyAMkMksFt8chfwnpEr90z-JTByhTBF6ah8',
  authDomain: 'basket-front-p4.firebaseapp.com',
  projectId: 'basket-front-p4',
  storageBucket: 'basket-front-p4.firebasestorage.app',
  messagingSenderId: '768487273792',
  appId: '1:768487273792:web:3539a7248858888078b6a5',
});

firebase.messaging();
