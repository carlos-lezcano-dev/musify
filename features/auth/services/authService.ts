import { assertSupabase } from '@/services/supabase/client';

export async function ensureSupabaseUser() {
  const supabase = assertSupabase();

  const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
  if (sessionError) throw sessionError;

  if (sessionData.session?.user) {
    return sessionData.session.user;
  }

  const { error: signInError } = await supabase.auth.signInAnonymously();
  if (signInError) throw signInError;

  const { data: refreshedSession, error: refreshedError } = await supabase.auth.getSession();
  if (refreshedError) throw refreshedError;

  if (!refreshedSession.session?.user) {
    throw new Error('No Supabase user session available.');
  }

  return refreshedSession.session.user;
}
