import { assertSupabase } from '@/lib/supabase';
import { Audio, AVPlaybackStatus, AVPlaybackStatusSuccess } from 'expo-av';
import { useEffect, useRef, useState } from 'react';

/**
 * useSong - Hook principal para reproducir una canción desde Supabase
 * Compatible con Web, iOS, Android y Desktop (vía web/electron).
 */
export function useSong(songId: string) {
  const soundRef = useRef<Audio.Sound | null>(null);

  const [song, setSong] = useState<any>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);

  // 1. Limpieza de memoria (Vital para tus 8GB de RAM)
  useEffect(() => {
    return () => {
      if (soundRef.current) {
        soundRef.current.unloadAsync();
      }
    };
  }, []);

  // 2. Configuración global de Audio
  useEffect(() => {
    Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
      staysActiveInBackground: true,
      shouldDuckAndroid: true,
    });
  }, []);

  /**
   * onPlaybackStatusUpdate - Actualiza la UI en tiempo real
   */
  const onPlaybackStatusUpdate = (status: AVPlaybackStatus) => {
    if (!status.isLoaded) {
      if (status.error) {
        setError(`Error de reproducción: ${status.error}`);
      }
      return;
    }

    const successStatus = status as AVPlaybackStatusSuccess;
    
    setPosition(successStatus.positionMillis);
    setDuration(successStatus.durationMillis ?? 0);
    setIsPlaying(successStatus.isPlaying);

    if (successStatus.didJustFinish) {
      setIsPlaying(false);
      setPosition(0);
    }
  };

  /**
   * loadAndPlay - Carga y reproduce desde Supabase
   */
  async function loadAndPlay() {
    const supabase = assertSupabase();
    try {
      setIsLoading(true);
      setError(null);

      // Obtener metadatos
      const { data: songData, error: dbError } = await supabase
        .from('songs')
        .select('id, title, artist, audio_path, cover_url, duration')
        .eq('id', songId)
        .single();

      if (dbError) throw new Error(`Error DB: ${dbError.message}`);
      setSong(songData);

      // URL Firmada (Bucket 'songs')
      const { data: urlData, error: urlError } = await supabase.storage
        .from('songs')
        .createSignedUrl(songData.audio_path, 3600);

      if (urlError) throw new Error(`Error Storage: ${urlError.message}`);

      // Descargar sonido previo si existe
      if (soundRef.current) {
        await soundRef.current.unloadAsync();
      }

      // Crear nueva instancia de sonido
      const { sound } = await Audio.Sound.createAsync(
        { uri: urlData.signedUrl },
        { shouldPlay: true },
        onPlaybackStatusUpdate
      );

      soundRef.current = sound;
    } catch (err: any) {
      setError(err.message);
      console.error('[useSong Error]', err.message);
    } finally {
      setIsLoading(false);
    }
  }

  /**
   * togglePlay - Pausa o reanuda validando el estado de carga
   */
  async function togglePlay() {
    if (!soundRef.current) {
      await loadAndPlay();
      return;
    }

    const status = await soundRef.current.getStatusAsync();
    
    if (status.isLoaded) {
      if (status.isPlaying) {
        await soundRef.current.pauseAsync();
      } else {
        await soundRef.current.playAsync();
      }
    } else {
      await loadAndPlay();
    }
  }

  /**
   * seekTo - Salta a un segundo específico
   */
  async function seekTo(millis: number) {
    if (soundRef.current) {
      const status = await soundRef.current.getStatusAsync();
      if (status.isLoaded) {
        await soundRef.current.setPositionAsync(millis);
      }
    }
  }

  /**
   * stop - Detiene y libera recursos
   */
  async function stop() {
    if (soundRef.current) {
      await soundRef.current.stopAsync();
      await soundRef.current.unloadAsync();
      soundRef.current = null;
      setIsPlaying(false);
      setPosition(0);
    }
  }

  return {
    song,
    isPlaying,
    isLoading,
    error,
    position,
    duration,
    loadAndPlay,
    togglePlay,
    seekTo,
    stop,
  };
}