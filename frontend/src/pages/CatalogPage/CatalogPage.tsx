import { useCallback, useMemo } from 'react'
import Header from '@/components/layout/Header/Header'
import FilterSidebar from '@/components/filters/FilterSidebar/FilterSidebar'
import FilterDrawer from '@/components/filters/FilterDrawer/FilterDrawer'
import ProductGrid from '@/components/product/ProductGrid/ProductGrid'
import { Button, EmptyState } from '@/components/ui'
import { useProducts } from '@/hooks/useProducts'
import { useCart } from '@/hooks/useCart'
import { useFiltersStore } from '@/store/filtersStore'
import { useUIStore } from '@/store/uiStore'
import { useUrlFiltersSync } from '@/hooks/useUrlFiltersSync'
import type { Product } from '@/types/product'

export default function CatalogPage() {
  useUrlFiltersSync()

  const { products, isLoading, error, total, totalPages } = useProducts()
  const { addToCart } = useCart()
  const { page, setPage, resetFilters, search, categories, priceRange, inventoryStatus, sortBy } =
    useFiltersStore()
  const { toggleFilterSidebar, isFilterSidebarOpen } = useUIStore()

  const activeFilterCount = useMemo(
    () =>
      (search ? 1 : 0) +
      (categories.length > 0 ? 1 : 0) +
      (priceRange[0] > 0 || priceRange[1] < 4_000_000 ? 1 : 0) +
      (inventoryStatus !== 'all' ? 1 : 0) +
      (sortBy !== 'newest' ? 1 : 0),
    [search, categories, priceRange, inventoryStatus, sortBy],
  )

  const pageNumbers = useMemo(
    () => Array.from({ length: totalPages }, (_, i) => i + 1),
    [totalPages],
  )

  // Stable ref — addToCart from useCart is already wrapped in useCallback
  const handleAddToCart = useCallback((product: Product) => addToCart(product), [addToCart])

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Filter sidebar — hidden on mobile, visible from md */}
          <aside className="hidden md:block w-64 flex-shrink-0" aria-label="Filtros de búsqueda">
            <div className="sticky top-24">
              <FilterSidebar />
            </div>
          </aside>

          {/* Main content */}
          <main className="flex-1 min-w-0">
            {/* Page title + count + mobile filter button */}
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Catálogo</h1>
                {!isLoading && !error && (
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {total} {total === 1 ? 'producto encontrado' : 'productos encontrados'}
                  </p>
                )}
              </div>

              {/* Mobile: open filter drawer */}
              <button
                type="button"
                onClick={toggleFilterSidebar}
                aria-label={`Abrir filtros${activeFilterCount > 0 ? `, ${activeFilterCount} activos` : ''}`}
                aria-expanded={isFilterSidebarOpen}
                className="md:hidden inline-flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-primary-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 flex-shrink-0"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z" />
                </svg>
                Filtros
                {activeFilterCount > 0 && (
                  <span
                    className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-primary-500 text-white text-[10px] font-bold"
                    aria-hidden="true"
                  >
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>

            {/* Error state */}
            {error && !isLoading && (
              <EmptyState
                icon={
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-slate-400" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
                  </svg>
                }
                title="Error al cargar productos"
                description="No pudimos conectarnos al servidor. Verifica tu conexión e inténtalo de nuevo."
                action={
                  <Button variant="primary" onClick={() => window.location.reload()}>
                    Reintentar
                  </Button>
                }
              />
            )}

            {/* Empty state */}
            {!isLoading && !error && products.length === 0 && (
              <EmptyState
                icon={
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-slate-400" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                  </svg>
                }
                title="Sin resultados"
                description="No encontramos productos con los filtros seleccionados. Prueba con otros términos."
                action={
                  <Button variant="outline" onClick={resetFilters}>
                    Limpiar filtros
                  </Button>
                }
              />
            )}

            {/* Product grid */}
            {(isLoading || products.length > 0) && (
              <ProductGrid
                products={products}
                isLoading={isLoading}
                onAddToCart={handleAddToCart}
              />
            )}

            {/* Pagination */}
            {!isLoading && totalPages > 1 && (
              <nav
                aria-label="Paginación de productos"
                className="flex items-center justify-center gap-2 mt-10"
              >
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page === 1}
                  onClick={() => setPage(page - 1)}
                  aria-label="Página anterior"
                >
                  ← Anterior
                </Button>

                <div className="flex items-center gap-1">
                  {pageNumbers.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPage(p)}
                      aria-label={`Ir a página ${p}`}
                      aria-current={p === page ? 'page' : undefined}
                      className={
                        p === page
                          ? 'w-8 h-8 rounded-lg text-sm font-semibold bg-primary-500 text-white'
                          : 'w-8 h-8 rounded-lg text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors'
                      }
                    >
                      {p}
                    </button>
                  ))}
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  disabled={page === totalPages}
                  onClick={() => setPage(page + 1)}
                  aria-label="Página siguiente"
                >
                  Siguiente →
                </Button>
              </nav>
            )}
          </main>
        </div>
      </div>

      <footer className="border-t border-slate-200 dark:border-slate-800 py-6">
        <p className="text-center text-xs text-slate-400 dark:text-slate-600">
          © 2026 Nova Store · Prueba técnica Locatel
        </p>
      </footer>

      {/* Mobile filter drawer */}
      <FilterDrawer />
    </div>
  )
}
