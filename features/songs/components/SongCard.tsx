import React, { memo } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type SongCardProps = {
  title: string;
  artist: string;
  coverUrl: string | null;
  isFavorite?: boolean;
  onPress?: () => void;
  onToggleFavorite?: () => void;
};

/**
 * SongCard - Tarjeta individual de canción
 * 
 * @memo - Optimizado para evitar re-renders innecesarios
 */
export const SongCard = memo<SongCardProps>(({
  title,
  artist,
  coverUrl,
  isFavorite = false,
  onPress,
  onToggleFavorite,
}) => {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
      disabled={!onPress}
    >
      {/* Cover */}
      <Image
        source={{ uri: coverUrl ?? 'https://via.placeholder.com/60' }}
        style={styles.cover}
        defaultSource={require('@/assets/images/icon.png')} // Usando un logo existente como placeholder
      />

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <Text style={styles.artist} numberOfLines={1}>
          {artist}
        </Text>
      </View>

      {/* Favorite Button */}
      {onToggleFavorite && (
        <TouchableOpacity
          onPress={(e) => {
            e.stopPropagation(); // Evita que se dispare onPress de la card
            onToggleFavorite();
          }}
          style={styles.favoriteButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }} // Área táctil más grande
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={24}
            color={isFavorite ? '#1ED760' : '#b3b3b3'}
          />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
});

SongCard.displayName = 'SongCard';

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  cover: {
    width: 60,
    height: 60,
    borderRadius: 6,
    backgroundColor: '#282828', // placeholder mientras carga
  },
  info: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  artist: {
    color: '#b3b3b3',
    fontSize: 14,
    marginTop: 2,
  },
  favoriteButton: {
    padding: 6,
  },
});