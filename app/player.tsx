import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Stack } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { usePlayer } from '@/features/player/context/PlayerContext'; // ← usa el contexto global, no useSong
import { type Song } from '@/features/songs/types/song.types';
import { fetchSongs } from '@/features/songs';

export default function PlayerScreen() {
  const [songs, setSongs] = useState<Song[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Todo el audio viene del contexto global — un solo reproductor para toda la app
  const { currentSong, isPlaying, isLoading: isAudioLoading, playSong, togglePlay } = usePlayer();

  // Índice calculado desde el contexto — no hace falta estado local
  const currentIndex = songs.findIndex((s) => s.id === currentSong?.id);

  // 1. Cargar canciones desde Supabase
  const load = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const data = await fetchSongs();
      setSongs(data);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.warn('Error cargando canciones:', error);
      setLoadError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // 2. Al tocar una canción de la lista → reproducir via contexto global
  const handleSelectSong = (song: Song) => {
    playSong({
      id: song.id,
      title: song.title,
      artist: song.artist,
      cover_url: song.cover_url ?? null,
      audio_path: song.audio_path,
    });
  };

  const playNext = () => {
    if (songs.length === 0) return;
    const nextIndex = (currentIndex + 1) % songs.length;
    handleSelectSong(songs[nextIndex]);
  };

  const playPrevious = () => {
    if (songs.length === 0) return;
    const prevIndex = (currentIndex - 1 + songs.length) % songs.length;
    handleSelectSong(songs[prevIndex]);
  };

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color="#1ED760" size="large" />
      </View>
    );
  }

  if (songs.length === 0) {
    return (
      <View style={styles.centered}>
        <Text style={styles.emptyText}>
          {loadError ?? 'No hay canciones disponibles en Supabase'}
        </Text>
        <TouchableOpacity style={styles.retryButton} onPress={load}>
          <Text style={styles.retryText}>Reintentar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: 'Reproducción', headerShown: true }} />
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>

        {/* Hero — canción actual del contexto global */}
        <View style={styles.hero}>
          <Image
            source={{ uri: currentSong?.cover_url ?? '' }}
            style={styles.cover}
          />
          <Text style={styles.songName}>{currentSong?.title ?? '—'}</Text>
          <Text style={styles.artistName}>{currentSong?.artist ?? '—'}</Text>

          <View style={styles.controls}>
            <TouchableOpacity onPress={playPrevious} disabled={songs.length <= 1}>
              <Ionicons name="play-skip-back" size={22} color="#ffffff" />
            </TouchableOpacity>

            <TouchableOpacity onPress={togglePlay} disabled={isAudioLoading}>
              {isAudioLoading
                ? <ActivityIndicator color="#ffffff" size="large" />
                : <Ionicons name={isPlaying ? 'pause-circle' : 'play-circle'} size={44} color="#ffffff" />
              }
            </TouchableOpacity>

            <TouchableOpacity onPress={playNext} disabled={songs.length <= 1}>
              <Ionicons name="play-skip-forward" size={22} color="#ffffff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Lista de canciones */}
        <Text style={styles.sectionTitle}>Canciones</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.songRow}>
          {songs.map((song, index) => (
            <TouchableOpacity
              key={song.id}
              style={[styles.songCard, index === currentIndex && styles.songCardActive]}
              activeOpacity={0.85}
              onPress={() => handleSelectSong(song)}
            >
              <Image source={{ uri: song.cover_url ?? '' }} style={styles.songImage} />
              <Text style={styles.songCardTitle} numberOfLines={1}>{song.title}</Text>
              <Text style={styles.songCardArtist} numberOfLines={1}>{song.artist}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  content: { paddingBottom: 100 }, 
  centered: { flex: 1, backgroundColor: '#121212', justifyContent: 'center', alignItems: 'center' },
  emptyText: { color: '#b3b3b3', fontSize: 16, textAlign: 'center', paddingHorizontal: 24 },
  retryButton: { marginTop: 16, backgroundColor: '#1ED760', borderRadius: 8, paddingVertical: 10, paddingHorizontal: 20 },
  retryText: { color: '#121212', fontWeight: '700' },
  hero: { backgroundColor: '#7a2e00', paddingTop: 12, paddingHorizontal: 16, paddingBottom: 24, alignItems: 'center' },
  cover: { width: 300, height: 300, borderRadius: 14, marginBottom: 16 },
  songName: { color: '#ffffff', fontSize: 24, fontWeight: '800' },
  artistName: { color: '#d0d0d0', marginTop: 4, marginBottom: 16 },
  controls: { flexDirection: 'row', alignItems: 'center', gap: 26 },
  sectionTitle: { color: '#ffffff', fontSize: 22, fontWeight: '800', paddingHorizontal: 16, marginTop: 14, marginBottom: 4 },
  songRow: { gap: 12, paddingHorizontal: 16, paddingTop: 12, paddingRight: 20 },
  songCard: { width: 190, opacity: 0.8 },
  songCardActive: { opacity: 1, borderBottomWidth: 2, borderBottomColor: '#1ED760' },
  songImage: { width: 190, height: 106, borderRadius: 10, marginBottom: 6 },
  songCardTitle: { color: '#ffffff', fontSize: 14, fontWeight: '700' },
  songCardArtist: { color: '#b3b3b3', fontSize: 12, marginTop: 2 },
});