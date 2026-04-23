// lib/mmkv.ts
// Shared MMKV instance. Import this wherever synchronous storage is needed.

import {MMKV} from 'react-native-mmkv';

export const storage = new MMKV();

// Zustand persist middleware adapter for MMKV
export const mmkvZustandStorage = {
  getItem: (key: string): string | null => storage.getString(key) ?? null,
  setItem: (key: string, value: string): void => storage.set(key, value),
  removeItem: (key: string): void => storage.delete(key),
};
