import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Header from '@/components/layout/Header/Header'
import ProductGrid from '@/components/product/ProductGrid/ProductGrid'
import { Button } from '@/components/ui'
import { useWishlistStore } from '@/store/wishlistStore'
import { useCart } from '@/hooks/useCart'
import { useProducts } from '@/hooks/useProducts'
import type { Product } from '@/types/product'

export default function FavoritesPage() {
  const wishlistIds = useWishlistStore((s) => s.ids)
  const clear = useWishlistStore((s) => s.clear)
  const { addToCart } = useCart()
  const { products, isLoading } = useProducts()

  const favoriteProducts = products.filter((p) => wishlistIds.includes(p.id))

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-red-500" aria-hidden="true">
                <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
              </svg>
              Mis favoritos
              {favoriteProducts.length > 0 && (
                <span className="text-sm font-normal text-slate-500 dark:text-slate-400">
                  ({favoriteProducts.length} {favoriteProducts.length === 1 ? 'producto' : 'productos'})
                </span>
              )}
            </h1>
          </div>
          {favoriteProducts.length > 0 && (
            <Button variant="ghost" size="sm" onClick={clear}>
              Limpiar lista
            </Button>
          )}
        </div>

        {favoriteProducts.length === 0 && !isLoading ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-24 gap-5 text-center"
          >
            <div className="w-20 h-20 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-10 h-10 text-red-400" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
              </svg>
            </div>
            <div>
              <p className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                Tu lista de favoritos está vacía
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Guarda los productos que te gustan tocando el corazón en cada tarjeta.
              </p>
            </div>
            <Link to="/">
              <Button variant="primary">Ver catálogo</Button>
            </Link>
          </motion.div>
        ) : (
          <ProductGrid
            products={favoriteProducts}
            isLoading={isLoading}
            skeletonCount={4}
            onAddToCart={(p: Product) => addToCart(p)}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 py-6">
        <p className="text-center text-xs text-slate-400 dark:text-slate-600">
          © 2026 Nova Store · Prueba técnica Locatel
        </p>
      </footer>
    </div>
  )
}
