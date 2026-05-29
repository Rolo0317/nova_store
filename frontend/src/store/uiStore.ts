import { create } from 'zustand'
import type { Product } from '@/types/product'

interface UIState {
  isMobileMenuOpen: boolean
  isFilterSidebarOpen: boolean
  isDarkMode: boolean
  toastMessage: string | null
  quickViewProduct: Product | null
  openMobileMenu: () => void
  closeMobileMenu: () => void
  toggleMobileMenu: () => void
  openFilterSidebar: () => void
  closeFilterSidebar: () => void
  toggleFilterSidebar: () => void
  toggleDarkMode: () => void
  showToast: (message: string, durationMs?: number) => void
  hideToast: () => void
  openQuickView: (product: Product) => void
  closeQuickView: () => void
}

const getInitialDarkMode = () => {
  if (typeof window === 'undefined') return false
  const stored = localStorage.getItem('nova-store-dark-mode')
  if (stored !== null) return JSON.parse(stored)
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

let toastTimer: ReturnType<typeof setTimeout> | null = null

export const useUIStore = create<UIState>()((set) => ({
  isMobileMenuOpen: false,
  isFilterSidebarOpen: false,
  isDarkMode: getInitialDarkMode(),
  toastMessage: null,
  quickViewProduct: null,

  openMobileMenu: () => set({ isMobileMenuOpen: true }),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),
  toggleMobileMenu: () => set((s) => ({ isMobileMenuOpen: !s.isMobileMenuOpen })),

  openFilterSidebar: () => set({ isFilterSidebarOpen: true }),
  closeFilterSidebar: () => set({ isFilterSidebarOpen: false }),
  toggleFilterSidebar: () => set((s) => ({ isFilterSidebarOpen: !s.isFilterSidebarOpen })),

  toggleDarkMode: () =>
    set((s) => {
      const next = !s.isDarkMode
      localStorage.setItem('nova-store-dark-mode', JSON.stringify(next))
      document.documentElement.classList.toggle('dark', next)
      return { isDarkMode: next }
    }),

  showToast: (message: string, durationMs = 2500) => {
    if (toastTimer) clearTimeout(toastTimer)
    set({ toastMessage: message })
    toastTimer = setTimeout(() => set({ toastMessage: null }), durationMs)
  },

  hideToast: () => {
    if (toastTimer) clearTimeout(toastTimer)
    set({ toastMessage: null })
  },

  openQuickView: (product: Product) => set({ quickViewProduct: product }),
  closeQuickView: () => set({ quickViewProduct: null }),
}))
