import { create } from 'zustand';

interface FilterState {
  colors: string[];
  sizes: string[];
  priceRange: [number, number];
}

interface FilterStore {
  filters: FilterState;
  setColorFilter: (color: string, checked: boolean) => void;
  setSizeFilter: (size: string, checked: boolean) => void;
  setPriceRange: (range: [number, number]) => void;
  clearFilters: () => void;
}

const initialFilters: FilterState = {
  colors: [],
  sizes: [],
  priceRange: [0, 500],
};

export const useFilterStore = create<FilterStore>((set) => ({
  filters: initialFilters,
  setColorFilter: (color, checked) =>
    set((state) => ({
      filters: {
        ...state.filters,
        colors: checked
          ? [...state.filters.colors, color]
          : state.filters.colors.filter((c) => c !== color),
      },
    })),
  setSizeFilter: (size, checked) =>
    set((state) => ({
      filters: {
        ...state.filters,
        sizes: checked
          ? [...state.filters.sizes, size]
          : state.filters.sizes.filter((s) => s !== size),
      },
    })),
  setPriceRange: (range) =>
    set((state) => ({
      filters: {
        ...state.filters,
        priceRange: range,
      },
    })),
  clearFilters: () => set({ filters: initialFilters }),
}));
