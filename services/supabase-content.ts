import { ensureSupabaseUser } from '@/features/auth/services/authService';
import { assertSupabase } from '@/services/supabase/client';

export type HomeSection = 'quick_access' | 'featured' | 'mixes';

export type HomeItem = {
  id: string;
  section: HomeSection;
  title: string;
  subtitle: string | null;
  image_url: string;
  sort_order: number;
};

export type ArtistRow = {
  id: string;
  name: string;
  genre: string;
  image_url: string;
};

export type PlayerNowPlaying = {
  context_title: string;
  title: string;
  artist: string;
  cover_url: string;
};

export type PlayerVideo = {
  id: string;
  title: string;
  artist: string;
  image_url: string;
  sort_order: number;
};

export async function fetchHomeItems(section: HomeSection) {
  const supabase = assertSupabase();
  const { data, error } = await supabase
    .from('home_items')
    .select('id, section, title, subtitle, image_url, sort_order')
    .eq('section', section)
    .order('sort_order', { ascending: true });

  if (error) throw error;
  return (data ?? []) as HomeItem[];
}

export async function fetchArtists() {
  const supabase = assertSupabase();
  const { data, error } = await supabase
    .from('artists')
    .select('id, name, genre, image_url')
    .order('name', { ascending: true });

  if (error) throw error;
  return (data ?? []) as ArtistRow[];
}

export async function fetchPlayerNowPlaying() {
  const supabase = assertSupabase();
  const { data, error } = await supabase
    .from('player_now_playing')
    .select('context_title, title, artist, cover_url')
    .eq('id', 1)
    .single();

  if (error) throw error;
  return data as PlayerNowPlaying;
}

export async function fetchPlayerVideos() {
  const supabase = assertSupabase();
  const { data, error } = await supabase
    .from('player_related_videos')
    .select('id, title, artist, image_url, sort_order')
    .order('sort_order', { ascending: true });

  if (error) throw error;
  return (data ?? []) as PlayerVideo[];
}

export async function fetchFavoriteIds() {
  const supabase = assertSupabase();
  const user = await ensureSupabaseUser();
  const { data, error } = await supabase
    .from('favorites')
    .select('item_id')
    .eq('user_id', user.id);

  if (error) throw error;
  return (data ?? []).map((row) => row.item_id as string);
}

export async function toggleFavorite(itemId: string) {
  const supabase = assertSupabase();
  const user = await ensureSupabaseUser();
  const { data: existing, error: existingError } = await supabase
    .from('favorites')
    .select('item_id')
    .eq('user_id', user.id)
    .eq('item_id', itemId)
    .maybeSingle();

  if (existingError) throw existingError;

  if (existing) {
    const { error } = await supabase
      .from('favorites')
      .delete()
      .eq('user_id', user.id)
      .eq('item_id', itemId);
    if (error) throw error;
    return false;
  }

  const { error } = await supabase.from('favorites').insert({ user_id: user.id, item_id: itemId });
  if (error) throw error;
  return true;
}

export type Song = {
  id: string;
  title: string;
  artist: string;
  audio_path: string;
  cover_url: string | null;
  duration: number | null;
};

export async function fetchSongs() {
  const supabase = assertSupabase();
  const { data, error } = await supabase
    .from('songs')
    .select('id, title, artist, audio_path, cover_url, duration')
    .order('created_at', { ascending: true });

  if (error) throw error;
  return (data ?? []) as Song[];
}