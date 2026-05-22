import { assertSupabase } from '@/services/supabase/client';
import { ensureSupabaseUser } from '@/features/auth';

export type HomeSection = 'quick_access' | 'featured' | 'mixes';

export type HomeItem = {
  id: string;
  section: HomeSection;
  title: string;
  subtitle: string | null;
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
