import { Image } from 'expo-image';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export type MediaSectionItem = {
  id: string;
  title: string;
  image: string;
  subtitle?: string;
};

type MediaSectionProps = {
  title: string;
  actionText?: string;
  items: MediaSectionItem[];
  variant: 'playlist' | 'mix';
  onActionPress?: () => void;
  onItemPress?: (item: MediaSectionItem) => void;
};

export function MediaSection({
  title,
  actionText = 'Mostrar todo',
  items,
  variant,
  onActionPress,
  onItemPress,
}: MediaSectionProps) {
  return (
    <>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <TouchableOpacity onPress={onActionPress} disabled={!onActionPress}>
          <Text style={styles.sectionAction}>{actionText}</Text>
        </TouchableOpacity>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {items.map((item) =>
          variant === 'playlist' ? (
            <TouchableOpacity
              key={item.id}
              style={styles.playlistCard}
              onPress={() => onItemPress?.(item)}
              activeOpacity={0.85}>
              <Image source={{ uri: item.image }} style={styles.playlistImage} />
              <Text style={styles.playlistTitle} numberOfLines={1}>
                {item.title}
              </Text>
              <Text style={styles.playlistSubtitle} numberOfLines={2}>
                {item.subtitle}
              </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              key={item.id}
              style={styles.mixCard}
              onPress={() => onItemPress?.(item)}
              activeOpacity={0.85}>
              <Image source={{ uri: item.image }} style={styles.mixImage} />
              <Text style={styles.mixTitle} numberOfLines={1}>
                {item.title}
              </Text>
            </TouchableOpacity>
          )
        )}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  sectionHeader: {
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 23,
    fontWeight: '800',
  },
  sectionAction: {
    color: '#a7a7a7',
    fontSize: 13,
    fontWeight: '700',
  },
  row: {
    gap: 12,
    paddingVertical: 10,
    paddingRight: 16,
  },
  playlistCard: {
    width: 165,
    backgroundColor: '#181818',
    borderRadius: 10,
    padding: 10,
  },
  playlistImage: {
    width: '100%',
    height: 145,
    borderRadius: 8,
    marginBottom: 10,
  },
  playlistTitle: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
  },
  playlistSubtitle: {
    color: '#b3b3b3',
    fontSize: 12,
    marginTop: 5,
    lineHeight: 16,
  },
  mixCard: {
    width: 140,
  },
  mixImage: {
    width: 140,
    height: 140,
    borderRadius: 8,
    marginBottom: 8,
  },
  mixTitle: {
    color: '#e5e5e5',
    fontSize: 13,
    fontWeight: '600',
  },
});
