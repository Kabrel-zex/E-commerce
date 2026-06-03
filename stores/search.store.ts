import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SearchState {
  query: string;
  history: string[];
  filters: Record<string, string>;
  setQuery: (q: string) => void;
  addToHistory: (q: string) => void;
  clearHistory: () => void;
  setFilter: (key: string, value: string) => void;
  clearFilters: () => void;
}

export const useSearchStore = create<SearchState>()(
  persist(
    (set, get) => ({
      query: "",
      history: [],
      filters: {},
      setQuery: (q) => set({ query: q }),
      addToHistory: (q) => {
        const h = get().history.filter((i) => i !== q);
        set({ history: [q, ...h].slice(0, 10) });
      },
      clearHistory: () => set({ history: [] }),
      setFilter: (key, value) => set({ filters: { ...get().filters, [key]: value } }),
      clearFilters: () => set({ filters: {} }),
    }),
    { name: "search-store" }
  )
);
