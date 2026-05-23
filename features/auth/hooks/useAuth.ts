import { useEffect, useState } from 'react';
import { User } from '../types/auth.types';
import { ensureSupabaseUser } from '../services/authService';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    ensureSupabaseUser().then(setUser).catch(console.error);
  }, []);

  return { user };
}
