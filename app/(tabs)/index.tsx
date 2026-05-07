import { MediaSection, type MediaSectionItem } from '@/components/home/MediaSection';
import { QuickAccessGrid } from '@/components/home/QuickAccessGrid';
import { FEATURED_PLAYLISTS, MIX_CARDS, QUICK_ACCESS_ITEMS } from '@/constants/home-content';
import {
  fetchFavoriteIds,
  fetchHomeItems,
  toggleFavorite,
  type HomeItem,
} from '@/services/supabase-content';
import { styles } from '@/styles';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, Text } from 'react-native';

type UIItem = { id: string; title: string; image: string; subtitle?: string };

export default function HomeScreen() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [quickAccess, setQuickAccess] = useState(QUICK_ACCESS_ITEMS);
  const [featuredPlaylists, setFeaturedPlaylists] = useState<UIItem[]>(FEATURED_PLAYLISTS);
  const [mixCards, setMixCards] = useState<UIItem[]>(MIX_CARDS);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  const mapHomeItems = (items: HomeItem[]): UIItem[] =>
    items.map((item) => ({
      id: item.id,
      title: item.title,
      subtitle: item.subtitle ?? undefined,
      image: item.image_url,
    }));

  useEffect(() => {
    const load = async () => {
      try {
        const [quick, featured, mixes, favorites] = await Promise.all([
          fetchHomeItems('quick_access'),
          fetchHomeItems('featured'),
          fetchHomeItems('mixes'),
          fetchFavoriteIds(),
        ]);

        if (quick.length > 0) setQuickAccess(mapHomeItems(quick));
        if (featured.length > 0) setFeaturedPlaylists(mapHomeItems(featured));
        if (mixes.length > 0) setMixCards(mapHomeItems(mixes));
        setFavoriteIds(favorites);
      } catch (error) {
        console.warn('Supabase home load failed, using fallback constants.', error);
      } finally {
        setIsLoading(false);
      }
    };

    load();
  }, []);

  const onToggleFavorite = async (id: string) => {
    try {
      const isFavorite = await toggleFavorite(id);
      setFavoriteIds((prev) =>
        isFavorite ? [...new Set([...prev, id])] : prev.filter((songId) => songId !== id)
      );
    } catch (error) {
      console.warn('Favorite toggle failed.', error);
    }
  };

  const openPlayerFromItem = (item: MediaSectionItem) => {
    router.push({
      pathname: '/player',
      params: {
        title: item.title,
        artist: item.subtitle ?? 'Musify',
        cover: item.image,
      },
    });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.brand}>Musify</Text>

      {isLoading ? (
        <ActivityIndicator color="#1ED760" />
      ) : (
        <QuickAccessGrid
          items={quickAccess}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
        />
      )}

      <MediaSection
        title="Creado para ti"
        items={featuredPlaylists}
        variant="playlist"
        onActionPress={() => router.push('/artists')}
        onItemPress={openPlayerFromItem}
      />

      <MediaSection
        title="Tus mixes favoritos"
        items={mixCards}
        variant="mix"
        onActionPress={() => router.push('/player')}
        onItemPress={openPlayerFromItem}
      />
    </ScrollView>
  );
}