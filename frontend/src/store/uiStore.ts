import { create } from 'zustand'

interface UIState {
  isMobileMenuOpen: boolean
  isFilterSidebarOpen: boolean
  isDarkMode: boolean
  openMobileMenu: () => void
  closeMobileMenu: () => void
  toggleMobileMenu: () => void
  openFilterSidebar: () => void
  closeFilterSidebar: () => void
  toggleFilterSidebar: () => void
  toggleDarkMode: () => void
}

const getInitialDarkMode = () => {
  if (typeof window === 'undefined') return false
  const stored = localStorage.getItem('nova-store-dark-mode')
  if (stored !== null) return JSON.parse(stored)
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export const useUIStore = create<UIState>()((set) => ({
  isMobileMenuOpen: false,
  isFilterSidebarOpen: false,
  isDarkMode: getInitialDarkMode(),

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
}))
