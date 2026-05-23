import { assertSupabase } from '@/services/supabase/client';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Audio, AVPlaybackStatus } from 'expo-av';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

export type CurrentSong = {
  id: string;
  title: string;
  artist: string;
  cover_url: string | null;
  audio_path: string;
};

type PlayerContextType = {
  currentSong: CurrentSong | null;
  isPlaying: boolean;
  isLoading: boolean;
  position: number;
  duration: number;
  playSong: (song: CurrentSong) => Promise<void>;
  togglePlay: () => Promise<void>;
  seekTo: (millis: number) => Promise<void>;
  stop: () => Promise<void>;
};

const PlayerContext = createContext<PlayerContextType | null>(null);

// LA LLAVE DEBE SER IDENTICA EN TODAS PARTES
const STORAGE_KEY = 'musify_last_played_song';

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const soundRef = useRef<Audio.Sound | null>(null);
  const [currentSong, setCurrentSong] = useState<CurrentSong | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  
    useEffect(() => {
      const initializeApp = async () => {
        try {
          // 1. Intentar cargar la última canción del disco local
          const saved = await AsyncStorage.getItem(STORAGE_KEY);
          
          if (saved) {
            const songData = JSON.parse(saved);
            setCurrentSong(songData);
            // Opcional: podrías llamar a playSong(songData) aquí si quieres que suene al abrir
          } else {
            // 2. Si es la primera vez (null), traer la primera de Supabase
            console.log("[INIT] Storage vacío, buscando en Supabase...");
            const supabase = assertSupabase();
            const { data: songs, error } = await supabase
              .from('songs') // Ajusta al nombre de tu tabla
              .select('*')
              .limit(1);
  
            if (!error && songs && songs.length > 0) {
              console.log("[INIT] Autoreproduciendo primera canción:", songs[0].title);
              await playSong(songs[0]); 
            }
          }
        } catch (error) {
          console.error("[INIT_ERROR]", error);
        }
      };
  
      initializeApp();
    }, []);

  // 2. Manejador de estado (ESTO SOLUCIONA EL ERROR DE LOADED)
  const onPlaybackStatusUpdate = (status: AVPlaybackStatus) => {
    if (!status.isLoaded) return; // Si no cargó, ignoramos para evitar errores

    setIsPlaying(status.isPlaying);
    setPosition(status.positionMillis);
    setDuration(status.durationMillis ?? 0);

    if (status.didJustFinish) {
      setIsPlaying(false);
      setPosition(0);
    }
  };

  // 3. Función Play Corregida
  const playSong = useCallback(async (song: CurrentSong) => {
    try {
      setIsLoading(true);
      console.log("[DEBUG] Guardando en Storage...");
      
      // GUARDAR ANTES QUE NADA
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(song));
      setCurrentSong(song);

      if (soundRef.current) {
        await soundRef.current.unloadAsync();
      }

      const supabase = assertSupabase();
      const { data, error } = await supabase.storage
        .from('songs')
        .createSignedUrl(song.audio_path, 3600);

      if (error) throw error;

      // CREAR SONIDO VINCULANDO EL MANEJADOR
      const { sound } = await Audio.Sound.createAsync(
        { uri: data.signedUrl },
        { shouldPlay: true },
        onPlaybackStatusUpdate // <-- Vincular aquí es vital
      );

      soundRef.current = sound;
      console.log("[DEBUG] Reproduciendo y guardado exitoso.");

    } catch (err) {
      console.error("[PLAYER_ERROR]", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const togglePlay = useCallback(async () => {
    if (!soundRef.current) {
      console.log(currentSong)
      if (currentSong) await playSong(currentSong);
      return;
    }
    const status = await soundRef.current.getStatusAsync();
    if (status.isLoaded) {
      status.isPlaying ? await soundRef.current.pauseAsync() : await soundRef.current.playAsync();
    }
  }, [currentSong, playSong]);

  const stop = useCallback(async () => {
    if (soundRef.current) {
      const status = await soundRef.current.getStatusAsync();
      if (status.isLoaded) {
        await soundRef.current.stopAsync();
        await soundRef.current.unloadAsync();
      }
      soundRef.current = null;
      setIsPlaying(false);
    }
  }, []);

  const seekTo = useCallback(async (millis: number) => {
    if (soundRef.current) {
      const status = await soundRef.current.getStatusAsync();
      if (status.isLoaded) await soundRef.current.setPositionAsync(millis);
    }
  }, []);

  return (
    <PlayerContext.Provider value={{ currentSong, isPlaying, isLoading, position, duration, playSong, togglePlay, seekTo, stop }}>
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayer debe usarse dentro de PlayerProvider');
  return ctx;
}