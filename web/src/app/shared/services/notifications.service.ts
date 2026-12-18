import { Injectable, inject } from '@angular/core';
import { Firestore, doc, setDoc } from '@angular/fire/firestore';
import { Messaging, getToken, onMessage } from '@angular/fire/messaging';
import { ToastService } from './toast.service';

/** Clave pública de los certificados push web (Firebase > Cloud Messaging). */
const VAPID_KEY = 'BNehEf1xZwEUWbHCXkbgTg0ftnE9BF-Jqm87uGUGwa_f2V4XZTtDwCHwaU1ILhTNMRzMWWBAN4C6cXOnshPYcBg';

/** Notificaciones push con Firebase Cloud Messaging. */
@Injectable({ providedIn: 'root' })
export class NotificationsService {
  private readonly messaging = inject(Messaging);
  private readonly firestore = inject(Firestore);
  private readonly toast = inject(ToastService);

  async activar(): Promise<void> {
    try {
      // Pide permiso al navegador para mostrar notificaciones
      const permiso = await Notification.requestPermission();
      if (permiso !== 'granted') {
        this.toast.error('No se han permitido las notificaciones.');
        return;
      }

      const registro = await navigator.serviceWorker.register('/firebase-messaging-sw.js');
      await navigator.serviceWorker.ready;
      const token = await getToken(this.messaging, { vapidKey: VAPID_KEY, serviceWorkerRegistration: registro });
      console.log('Token FCM:', token);

      // Se guarda para que la Cloud Function sepa a quién enviar la notificación
      await setDoc(doc(this.firestore, 'tokens', token), { token, plataforma: 'web' });

      // Notificaciones recibidas con la web abierta
      onMessage(this.messaging, (mensaje) => {
        this.toast.info(`${mensaje.notification?.title}: ${mensaje.notification?.body}`);
      });
      this.toast.exito('Notificaciones activadas.');
    } catch (error) {
      console.error(error);
      this.toast.error('No se han podido activar las notificaciones.');
    }
  }
}
