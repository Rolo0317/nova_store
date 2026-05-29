import type { InventoryStatus } from './product'

export type SortOption = 'price_asc' | 'price_desc' | 'rating' | 'name' | 'newest'

export interface FiltersState {
  search: string
  categories: string[]
  priceRange: [number, number]
  inventoryStatus: InventoryStatus | 'all'
  sortBy: SortOption
  page: number
}

export interface FiltersActions {
  setSearch: (search: string) => void
  setCategories: (categories: string[]) => void
  toggleCategory: (category: string) => void
  setPriceRange: (range: [number, number]) => void
  setInventoryStatus: (status: InventoryStatus | 'all') => void
  setSortBy: (sort: SortOption) => void
  setPage: (page: number) => void
  resetFilters: () => void
}
