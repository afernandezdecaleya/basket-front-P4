import { useEvent } from 'expo';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import colores from '../colores';

export default function Multimedia({ route }) {
  const { jugador } = route.params;
  const player = useVideoPlayer(jugador.videoUrl);
  const { isPlaying } = useEvent(player, 'playingChange', { isPlaying: player.playing });
  const [silencio, setSilencio] = useState(false);

  const cambiarSonido = () => {
    player.muted = !silencio;
    setSilencio(!silencio);
  };

  return (
    <View style={styles.pantalla}>
      <Text style={styles.titulo}>
        {jugador.nombre} {jugador.apellidos}
      </Text>

      <VideoView player={player} style={styles.video} nativeControls={false} contentFit="contain" />

      <View style={styles.botones}>
        <Button title="-10 s" color={colores.naranja} onPress={() => player.seekBy(-10)} />
        <Button
          title={isPlaying ? 'Pausa' : 'Play'}
          color={colores.naranja}
          onPress={() => (isPlaying ? player.pause() : player.play())}
        />
        <Button title="+10 s" color={colores.naranja} onPress={() => player.seekBy(10)} />
        <Button
          title={silencio ? 'Sonido' : 'Silencio'}
          color={colores.naranja}
          onPress={cambiarSonido}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, padding: 16 },
  titulo: {
    color: colores.texto,
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  video: { width: '100%', aspectRatio: 16 / 9, maxHeight: '60%', backgroundColor: '#000' },
  botones: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 16 },
});
