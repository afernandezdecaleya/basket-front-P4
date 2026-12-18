import {
  getMessaging,
  getToken,
  onMessage,
  setBackgroundMessageHandler,
} from '@react-native-firebase/messaging';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Alert, Button, PermissionsAndroid, Platform } from 'react-native';
import colores from './src/colores';
import { guardarToken } from './src/firebase';
import Detalle from './src/screens/Detalle';
import Inicio from './src/screens/Inicio';
import Multimedia from './src/screens/Multimedia';

// Notificaciones recibidas con la app cerrada o en segundo plano
if (Platform.OS === 'android') {
  setBackgroundMessageHandler(getMessaging(), async (mensaje) => {
    console.log('Notificación en segundo plano:', mensaje.notification);
  });
}

const Stack = createNativeStackNavigator();

async function configurarNotificaciones() {
  // Desde Android 13 hay que pedir permiso para mostrar notificaciones
  const permiso = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);
  if (permiso !== PermissionsAndroid.RESULTS.GRANTED) return;

  const token = await getToken(getMessaging());
  console.log('Token FCM:', token);
  await guardarToken(token);
}

export default function App() {
  useEffect(() => {
    if (Platform.OS !== 'android') return;

    configurarNotificaciones().catch((error) => console.log(error));

    // Notificaciones recibidas con la app abierta
    return onMessage(getMessaging(), async (mensaje) => {
      Alert.alert(mensaje.notification?.title ?? 'Notificación', mensaje.notification?.body);
    });
  }, []);

  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        screenOptions={({ navigation, route }) => ({
          headerStyle: { backgroundColor: colores.tarjeta },
          headerTintColor: colores.naranja,
          contentStyle: { backgroundColor: colores.fondo },
          // Botón del menú para volver a la ventana inicial
          headerRight: () =>
            route.name !== 'Inicio' && (
              <Button title="Inicio" color={colores.naranja} onPress={() => navigation.popToTop()} />
            ),
        })}
      >
        <Stack.Screen name="Inicio" component={Inicio} options={{ title: 'Plantilla' }} />
        <Stack.Screen name="Detalle" component={Detalle} />
        <Stack.Screen name="Multimedia" component={Multimedia} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
