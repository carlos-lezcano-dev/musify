import { assertSupabase } from '@/services/supabase/client';

export type Artist = {
  id: string;
  name: string;
  genre: string;
  image_url: string;
};

export async function fetchArtists() {
  const supabase = assertSupabase();
  const { data, error } = await supabase
    .from('artists')
    .select('id, name, genre, image_url')
    .order('name', { ascending: true });

  if (error) throw error;
  return (data ?? []) as Artist[];
}
