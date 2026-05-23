import { assertSupabase } from '@/services/supabase/client';
import type { Song } from '../types/song.types';

export const songsService = {
  async getAll(): Promise<Song[]> {
    const supabase = assertSupabase();
    
    console.log("Fetching songs from Supabase...");
    const { data, error } = await supabase
      .from('songs')
      .select('id, title, artist, audio_path, cover_url, duration, created_at')
      .order('created_at', { ascending: false });

    if (error) {
      console.error("Supabase Error:", error);
      throw new Error(`Error fetching songs: ${error.message}`);
    }
    console.log("Fetched songs:", data);
    return data ?? [];
  },

  async getById(id: string): Promise<Song | null> {
    const supabase = assertSupabase();
    
    const { data, error } = await supabase
      .from('songs')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw new Error(`Error fetching song: ${error.message}`);
    }
    
    return data;
  },

  async search(query: string): Promise<Song[]> {
    const supabase = assertSupabase();
    
    const { data, error } = await supabase
      .from('songs')
      .select('*')
      .or(`title.ilike.%${query}%,artist.ilike.%${query}%`)
      .order('created_at', { ascending: false });

    if (error) throw new Error(`Error searching songs: ${error.message}`);
    return data ?? [];
  },

  async getAudioUrl(audioPath: string, expiresIn: number = 3600): Promise<string> {
    const supabase = assertSupabase();
    
    const { data, error } = await supabase.storage
      .from('songs')
      .createSignedUrl(audioPath, expiresIn);

    if (error) throw new Error(`Error generating audio URL: ${error.message}`);
    return data.signedUrl;
  },
};

export async function fetchSongs(): Promise<Song[]> {
    return songsService.getAll();
}
