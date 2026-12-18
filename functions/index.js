import { initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getMessaging } from 'firebase-admin/messaging';
import { onDocumentCreated, onDocumentUpdated } from 'firebase-functions/v2/firestore';

initializeApp();

// Envía una notificación push a todos los dispositivos guardados en la colección "tokens"
async function enviarNotificacion(titulo, texto) {
  const tokens = (await getFirestore().collection('tokens').get()).docs.map((doc) => doc.id);
  if (tokens.length === 0) return;

  await getMessaging().sendEachForMulticast({
    tokens,
    notification: { title: titulo, body: texto },
  });
}

// Cuando se crea un jugador
export const jugadorCreado = onDocumentCreated('players/{id}', (evento) => {
  const jugador = evento.data.data();
  return enviarNotificacion('Nuevo jugador', `${jugador.nombre} ${jugador.apellidos} se ha unido al equipo`);
});

// Cuando se modifica un jugador
export const jugadorModificado = onDocumentUpdated('players/{id}', (evento) => {
  const jugador = evento.data.after.data();
  return enviarNotificacion('Jugador actualizado', `Se han modificado los datos de ${jugador.nombre} ${jugador.apellidos}`);
});
