import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import type { QuickAccessItem } from '../constants/homeContent';

type QuickAccessGridProps = {
  items: QuickAccessItem[];
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
};

export function QuickAccessGrid({ items, favoriteIds, onToggleFavorite }: QuickAccessGridProps) {
  return (
    <View style={styles.quickGrid}>
      {items.map((item) => {
        const isFavorite = favoriteIds.includes(item.id);

        return (
          <View key={item.id} style={styles.quickCard}>
            <Image source={{ uri: item.image }} style={styles.quickImage} />
            <View style={styles.quickTextWrap}>
              <Text style={styles.quickTitle} numberOfLines={1}>
                {item.title}
              </Text>
            </View>
            <TouchableOpacity onPress={() => onToggleFavorite(item.id)} style={styles.heartButton}>
              <Ionicons
                name={isFavorite ? 'heart' : 'heart-outline'}
                size={18}
                style={[styles.heartIcon, isFavorite ? styles.heartFavorite : styles.heartDefault]}
              />
            </TouchableOpacity>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },
  quickCard: {
    width: '48%',
    backgroundColor: '#242424',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
  quickImage: {
    width: 56,
    height: 56,
  },
  quickTextWrap: {
    flex: 1,
    paddingHorizontal: 8,
  },
  quickTitle: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 13,
  },
  heartButton: {
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  heartIcon: {
    fontSize: 18,
    fontWeight: '700',
  },
  heartFavorite: {
    color: '#1ED760',
  },
  heartDefault: {
    color: '#b3b3b3',
  },
});
