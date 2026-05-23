import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Platform } from 'react-native';
import 'react-native-reanimated';

import { ensureSupabaseUser } from '@/features/auth/services/authService';
import { PlayerProvider } from '@/features/player/context/PlayerContext';
import { useColorScheme } from '@/shared/hooks/useColorScheme';

if (Platform.OS === 'web') {
  require('../global.css');
}

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    ensureSupabaseUser().catch((error: any) => {
      console.warn('Supabase auth bootstrap failed.', error);
    });
  }, []);

  return (
    <PlayerProvider>

      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>

    </PlayerProvider>
    
  );
}