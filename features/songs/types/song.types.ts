/**
 * Types para el feature de canciones
 */

export type Song = {
    id: string;
    title: string;
    artist: string;
    audio_path: string;
    cover_url: string | null;
    duration: number | null;
    created_at?: string;
  };
  
  export type SongWithFavorite = Song & {
    isFavorite: boolean;
  };
  
  export type CreateSongInput = Omit<Song, 'id' | 'created_at'>;
  
  export type UpdateSongInput = Partial<CreateSongInput>;