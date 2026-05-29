import { create } from 'zustand'
import type { FiltersState, FiltersActions, SortOption } from '@/types/filters'
import type { InventoryStatus } from '@/types/product'

const DEFAULT_PRICE_RANGE: [number, number] = [0, 4_000_000]

type FiltersStore = FiltersState & FiltersActions

export const useFiltersStore = create<FiltersStore>()((set) => ({
  search: '',
  categories: [],
  priceRange: DEFAULT_PRICE_RANGE,
  inventoryStatus: 'all',
  sortBy: 'newest',
  page: 1,

  setSearch: (search: string) => set({ search, page: 1 }),

  setCategories: (categories: string[]) => set({ categories, page: 1 }),

  toggleCategory: (category: string) =>
    set((state) => ({
      categories: state.categories.includes(category)
        ? state.categories.filter((c) => c !== category)
        : [...state.categories, category],
      page: 1,
    })),

  setPriceRange: (range: [number, number]) => set({ priceRange: range, page: 1 }),

  setInventoryStatus: (status: InventoryStatus | 'all') =>
    set({ inventoryStatus: status, page: 1 }),

  setSortBy: (sortBy: SortOption) => set({ sortBy, page: 1 }),

  setPage: (page: number) => set({ page }),

  resetFilters: () =>
    set({
      search: '',
      categories: [],
      priceRange: DEFAULT_PRICE_RANGE,
      inventoryStatus: 'all',
      sortBy: 'newest',
      page: 1,
    }),
}))
