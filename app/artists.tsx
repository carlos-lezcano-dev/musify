import { Image } from 'expo-image';
import { Stack, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { fetchArtists } from '@/features/artists';
import { ARTISTS } from '@/features/artists/constants/artists.constants';

export default function ArtistsScreen() {
  const router = useRouter();
  const [artists, setArtists] = useState(
    ARTISTS.map((artist) => ({
      id: artist.id,
      name: artist.name,
      genre: artist.genre,
      image: artist.image,
    }))
  );
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchArtists();
        if (data.length > 0) {
          setArtists(
            data.map((artist) => ({
              id: artist.id,
              name: artist.name,
              genre: artist.genre,
              image: artist.image_url,
            }))
          );
        }
      } catch (error) {
        console.warn('Supabase artists load failed, using fallback constants.', error);
      } finally {
        setIsLoading(false);
      }
    };

    load();
  }, []);

  return (
    <>
      <Stack.Screen options={{ title: 'Todos los artistas', headerShown: true }} />
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <Text style={styles.title}>Todos los artistas</Text>
        <Text style={styles.subtitle}>Explora tus artistas favoritos en Musify</Text>

        {isLoading ? (
          <ActivityIndicator color="#1ED760" />
        ) : (
          <View style={styles.grid}>
            {artists.map((artist) => (
              <TouchableOpacity
                key={artist.id}
                style={styles.card}
                activeOpacity={0.85}
                onPress={() =>
                  router.push({
                    pathname: '/player',
                    params: {
                      title: artist.name,
                      artist: artist.genre,
                      cover: artist.image,
                      context: 'Artista seleccionado',
                    },
                  })
                }>
                <Image source={{ uri: artist.image }} style={styles.image} />
                <Text style={styles.name} numberOfLines={1}>
                  {artist.name}
                </Text>
                <Text style={styles.genre} numberOfLines={1}>
                  {artist.genre}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 30,
  },
  title: {
    color: '#ffffff',
    fontSize: 30,
    fontWeight: '800',
  },
  subtitle: {
    color: '#b3b3b3',
    marginTop: 6,
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  card: {
    width: '48%',
    backgroundColor: '#181818',
    borderRadius: 12,
    padding: 10,
  },
  image: {
    width: '100%',
    height: 140,
    borderRadius: 10,
    marginBottom: 10,
  },
  name: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  genre: {
    color: '#b3b3b3',
    fontSize: 13,
    marginTop: 4,
  },
});
