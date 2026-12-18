import { initializeApp } from 'firebase/app';
import { collection, doc, getDocs, getFirestore, orderBy, query, setDoc } from 'firebase/firestore';

// Configuración de la app web del proyecto de Firebase
const firebaseConfig = {
  apiKey: 'AIzaSyAMkMksFt8chfwnpEr90z-JTByhTBF6ah8',
  authDomain: 'basket-front-p4.firebaseapp.com',
  projectId: 'basket-front-p4',
  storageBucket: 'basket-front-p4.firebasestorage.app',
  messagingSenderId: '768487273792',
  appId: '1:768487273792:web:3539a7248858888078b6a5',
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Devuelve todos los jugadores de la colección "players" ordenados por dorsal
export async function obtenerJugadores() {
  const consulta = await getDocs(query(collection(db, 'players'), orderBy('dorsal')));
  return consulta.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}

// Guarda el token del dispositivo para que la Cloud Function sepa a quién enviar la notificación
export async function guardarToken(token) {
  await setDoc(doc(db, 'tokens', token), { token, plataforma: 'android' });
}
