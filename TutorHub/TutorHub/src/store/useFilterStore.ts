import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { CategoryFilter } from '@/utils/filterSessions';

type FilterState = {
  query: string;
  category: CategoryFilter;
  hasHydrated: boolean;
  setQuery: (query: string) => void;
  setCategory: (category: CategoryFilter) => void;
  clearFilters: () => void;
  setHasHydrated: (value: boolean) => void;
};

export const useFilterStore = create<FilterState>()(
  persist(
    (set) => ({
      query: '',
      category: 'All',
      hasHydrated: false,
      setQuery: (query) => set({ query }),
      setCategory: (category) => set({ category }),
      clearFilters: () => set({ query: '', category: 'All' }),
      setHasHydrated: (value) => set({ hasHydrated: value }),
    }),
    {
      name: 'tutorhub:filter:v1',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        query: state.query,
        category: state.category,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);