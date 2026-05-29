import Header from '@/components/layout/Header/Header'
import FilterSidebar from '@/components/filters/FilterSidebar/FilterSidebar'
import ProductGrid from '@/components/product/ProductGrid/ProductGrid'
import { Button, EmptyState } from '@/components/ui'
import { useProducts } from '@/hooks/useProducts'
import { useCart } from '@/hooks/useCart'
import { useFiltersStore } from '@/store/filtersStore'
import { useUrlFiltersSync } from '@/hooks/useUrlFiltersSync'
import type { Product } from '@/types/product'

export default function CatalogPage() {
  useUrlFiltersSync()

  const { products, isLoading, error, total, totalPages } = useProducts()
  const { addToCart } = useCart()
  const { page, setPage, resetFilters } = useFiltersStore()

  const handleAddToCart = (product: Product) => {
    addToCart(product)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Filter sidebar — hidden on mobile, visible from md */}
          <div className="hidden md:block w-64 flex-shrink-0">
            <div className="sticky top-24">
              <FilterSidebar />
            </div>
          </div>

          {/* Main content */}
          <main className="flex-1 min-w-0">
            {/* Page title + count */}
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Catálogo</h1>
                {!isLoading && !error && (
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {total} {total === 1 ? 'producto encontrado' : 'productos encontrados'}
                  </p>
                )}
              </div>
            </div>

            {/* Error state */}
            {error && !isLoading && (
              <EmptyState
                icon="⚠️"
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
                icon="🔍"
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
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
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
    </div>
  )
}
