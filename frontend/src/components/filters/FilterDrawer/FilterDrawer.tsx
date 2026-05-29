import { useEffect } from 'react'
import { useUIStore } from '@/store/uiStore'
import FilterSidebar from '@/components/filters/FilterSidebar/FilterSidebar'

export default function FilterDrawer() {
  const isOpen = useUIStore((s) => s.isFilterSidebarOpen)
  const close  = useUIStore((s) => s.closeFilterSidebar)

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [isOpen, close])

  // Body scroll lock while open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    // Wrapper hidden on md+ — drawer only operates on mobile
    <div className="md:hidden">
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={close}
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Slide-in panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Filtros de búsqueda"
        className={`fixed inset-y-0 left-0 z-50 w-80 max-w-[85vw] bg-white dark:bg-slate-900 shadow-2xl flex flex-col transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex-1 overflow-y-auto p-5">
          <FilterSidebar onClose={close} />
        </div>
      </div>
    </div>
  )
}
