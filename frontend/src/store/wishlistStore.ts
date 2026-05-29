import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface WishlistStore {
  ids: string[]
  toggle: (id: string) => void
  isWishlisted: (id: string) => boolean
  count: () => number
  clear: () => void
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      ids: [],

      toggle: (id) =>
        set((s) => ({
          ids: s.ids.includes(id) ? s.ids.filter((i) => i !== id) : [...s.ids, id],
        })),

      isWishlisted: (id) => get().ids.includes(id),

      count: () => get().ids.length,

      clear: () => set({ ids: [] }),
    }),
    { name: 'nova-store-wishlist' },
  ),
)
