import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product } from '@/types/product'

interface RecentlyViewedStore {
  products: Product[]
  add: (product: Product) => void
  clear: () => void
}

export const useRecentlyViewedStore = create<RecentlyViewedStore>()(
  persist(
    (set) => ({
      products: [],

      add: (product) =>
        set((s) => ({
          // Keeps the product at the front, deduplicates, max 8 items
          products: [product, ...s.products.filter((p) => p.id !== product.id)].slice(0, 8),
        })),

      clear: () => set({ products: [] }),
    }),
    { name: 'nova-store-recently-viewed' },
  ),
)
