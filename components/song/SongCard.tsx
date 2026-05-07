import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type SongCardProps = {
  title: string;
  artist: string;
  coverUrl: string;
  isFavorite: boolean;
  onToggleFavorite: () => void;
};

const SongCard = ({ title, artist, coverUrl, isFavorite, onToggleFavorite }: SongCardProps) => {
  return (
    <View style={styles.card}>
      <Image source={{ uri: coverUrl }} style={styles.cover} />
      <View style={styles.info}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.artist}>{artist}</Text>
      </View>
      <TouchableOpacity onPress={onToggleFavorite} style={styles.favoriteButton}>
        <Text style={styles.favoriteIcon}>{isFavorite ? '♥' : '♡'}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  cover: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  info: {
    flex: 1,
  },
  title: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  artist: {
    color: '#b3b3b3',
    fontSize: 14,
    marginTop: 4,
  },
  favoriteButton: {
    padding: 6,
  },
  favoriteIcon: {
    color: '#FFD700',
    fontSize: 24,
  },
});

export default SongCard;