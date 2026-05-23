import { usePlayer } from '../context/PlayerContext';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function MiniPlayer() {
  const { currentSong, isPlaying, togglePlay } = usePlayer();
  const router = useRouter();

  if (!currentSong) return null;

  return (
    <TouchableOpacity 
      activeOpacity={0.9} 
      onPress={() => router.push('/player')}
      style={styles.container}
    >
      <View style={styles.content}>
        <View style={styles.songInfo}>
          <Image 
            source={{ uri: currentSong.cover_url || 'https://via.placeholder.com/150' }} 
            style={styles.cover} 
          />
          <View style={styles.textContainer}>
            <Text style={styles.title} numberOfLines={1}>{currentSong.title}</Text>
            <Text style={styles.artist} numberOfLines={1}>{currentSong.artist}</Text>
          </View>
        </View>

        <TouchableOpacity 
          onPress={(e) => {
            e.stopPropagation();
            togglePlay();
          }} 
          style={styles.playButton}
        >
          <Ionicons name={isPlaying ? "pause" : "play"} size={30} color="white" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 70,
    backgroundColor: '#181818',
    borderTopWidth: 1,
    borderTopColor: '#282828',
    paddingHorizontal: 15,
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  songInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  cover: {
    width: 45,
    height: 45,
    borderRadius: 4,
  },
  textContainer: {
    marginLeft: 12,
    flex: 1,
  },
  title: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  artist: {
    color: '#b3b3b3',
    fontSize: 12,
  },
  playButton: {
    padding: 10,
  }
});