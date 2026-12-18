import { Component } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import colores from '../colores';
import { obtenerJugadores } from '../firebase';

export default class Inicio extends Component {
  state = { jugadores: [], mensaje: 'Cargando...' };

  async componentDidMount() {
    try {
      const jugadores = await obtenerJugadores();
      this.setState({ jugadores, mensaje: 'No hay jugadores' });
    } catch (error) {
      console.log(error);
      this.setState({ mensaje: 'No se han podido cargar los jugadores' });
    }
  }

  pintarJugador = ({ item }) => (
    <Pressable
      style={styles.fila}
      onPress={() => this.props.navigation.navigate('Detalle', { jugador: item })}
    >
      <Image source={{ uri: item.fotoUrl }} style={styles.foto} />
      <View style={styles.datos}>
        <Text style={styles.nombre}>
          {item.nombre} {item.apellidos}
        </Text>
        <Text style={styles.info}>
          #{item.dorsal} · {item.posicion}
        </Text>
      </View>
    </Pressable>
  );

  render() {
    return (
      <View style={styles.pantalla}>
        <Text style={styles.titulo}>EQUIPO BASKET</Text>
        <FlatList
          data={this.state.jugadores}
          keyExtractor={(jugador) => jugador.id}
          renderItem={this.pintarJugador}
          ListEmptyComponent={<Text style={styles.info}>{this.state.mensaje}</Text>}
        />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, padding: 12 },
  titulo: {
    color: colores.naranja,
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colores.tarjeta,
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
  },
  foto: { width: 60, height: 60, borderRadius: 30, marginRight: 12 },
  datos: { flex: 1 },
  nombre: { color: colores.texto, fontSize: 17, fontWeight: 'bold' },
  info: { color: colores.gris, marginTop: 4 },
});
