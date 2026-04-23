// store/cacheStore.ts
// MMKV-persisted cache for restaurants and user profile.

import {create} from 'zustand';
import {persist, createJSONStorage} from 'zustand/middleware';
import {mmkvZustandStorage} from '../lib/mmkv';
import {Restaurant} from '../models/Restaurant';
import {UserProfile} from '../models/UserProfile';

interface CacheState {
  restaurants: Restaurant[];
  profile: UserProfile | null;

  setRestaurants: (items: Restaurant[]) => void;
  setProfile: (profile: UserProfile | null) => void;
  clearCache: () => void;
}

export const useCacheStore = create<CacheState>()(
  persist(
    set => ({
      restaurants: [],
      profile: null,

      setRestaurants: (items: Restaurant[]) => set({restaurants: items}),
      setProfile: (profile: UserProfile | null) => set({profile}),
      clearCache: () => set({restaurants: [], profile: null}),
    }),
    {
      name: 'sem-gluten-poa-cache',
      storage: createJSONStorage(() => mmkvZustandStorage),
    },
  ),
);
