/**
 * Global Types for Musify
 */

export type ThemeMode = 'light' | 'dark';

export type ApiResponse<T> = {
  data: T | null;
  error: string | null;
};
