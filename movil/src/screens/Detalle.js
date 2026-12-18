import { useState } from 'react';
import { Button, Image, Linking, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import colores from '../colores';

export default function Detalle({ route, navigation }) {
  const { jugador } = route.params;
  const [zoom, setZoom] = useState(false);

  const datos = [
    ['Dorsal', jugador.dorsal],
    ['Posición', jugador.posicion],
    ['Edad', `${jugador.edad} años`],
    ['Altura', `${jugador.altura} cm`],
    ['Peso', `${jugador.peso} kg`],
    ['Nacionalidad', jugador.nacionalidad],
    ['Puntos por partido', jugador.puntosPorPartido],
  ];

  return (
    <ScrollView contentContainerStyle={styles.pantalla}>
      {/* Al pulsar la foto se abre ampliada */}
      <Pressable onPress={() => setZoom(true)}>
        <Image source={{ uri: jugador.fotoUrl }} style={styles.foto} resizeMode="contain" />
      </Pressable>

      <Text style={styles.nombre}>
        {jugador.nombre} {jugador.apellidos}
      </Text>

      {datos.map(([etiqueta, valor]) => (
        <View key={etiqueta} style={styles.fila}>
          <Text style={styles.etiqueta}>{etiqueta}</Text>
          <Text style={styles.valor}>{valor}</Text>
        </View>
      ))}

      <Text style={styles.biografia}>{jugador.biografia}</Text>

      <Button
        title="Ver vídeo"
        color={colores.naranja}
        onPress={() => navigation.navigate('Multimedia', { jugador })}
      />
      <View style={styles.separador} />
      <Button title="Más información" onPress={() => Linking.openURL(jugador.infoUrl)} />

      <Modal visible={zoom} transparent onRequestClose={() => setZoom(false)}>
        <Pressable style={styles.modal} onPress={() => setZoom(false)}>
          <Image source={{ uri: jugador.fotoUrl }} style={styles.fotoGrande} resizeMode="contain" />
        </Pressable>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pantalla: { padding: 16 },
  foto: { width: '100%', height: 220 },
  nombre: {
    color: colores.naranja,
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 12,
  },
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colores.tarjeta,
    paddingVertical: 8,
  },
  etiqueta: { color: colores.gris },
  valor: { color: colores.texto },
  biografia: { color: colores.texto, marginVertical: 16, lineHeight: 20 },
  separador: { height: 8 },
  modal: { flex: 1, backgroundColor: 'rgba(0,0,0,0.95)', justifyContent: 'center' },
  fotoGrande: { width: '100%', height: '100%' },
});
