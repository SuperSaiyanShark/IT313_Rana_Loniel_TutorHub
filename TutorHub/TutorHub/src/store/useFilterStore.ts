import { create } from 'zustand';
import { CategoryFilter } from '@/utils/filterSessions';

type FilterState = {
  query: string;
  category: CategoryFilter;
  setQuery: (query: string) => void;
  setCategory: (category: CategoryFilter) => void;
  clearFilters: () => void;
};

export const useFilterStore = create<FilterState>((set) => ({
  query: '',
  category: 'All',
  setQuery: (query) => set({ query }),
  setCategory: (category) => set({ category }),
  clearFilters: () => set({ query: '', category: 'All' }),
}));