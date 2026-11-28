import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { Platform } from 'react-native';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL ?? '';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

function missingConfigError() {
  return new Error(
    'Missing Supabase env vars. Create .env from .env.example and set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY, then restart Expo.'
  );
}

// No creamos el cliente con strings vacíos: eso hace que Metro falle al cargar la app.
// El acceso real se valida en assertSupabase(); mientras tanto la app usa datos fallback.
export const supabase: SupabaseClient = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        storage: Platform.OS === 'web' ? undefined : AsyncStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: Platform.OS === 'web',
      },
    })
  : (new Proxy({} as SupabaseClient, {
      get() {
        throw missingConfigError();
      },
    }));

export function assertSupabase() {
  if (!isSupabaseConfigured) throw missingConfigError();
  return supabase;
}
