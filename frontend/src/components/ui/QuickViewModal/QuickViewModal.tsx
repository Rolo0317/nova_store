import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useUIStore } from '@/store/uiStore'
import { useCart } from '@/hooks/useCart'
import { Button, RatingStars, ProductBadge, InventoryBadge } from '@/components/ui'
import { formatPrice } from '@/utils/currency'

export default function QuickViewModal() {
  const product = useUIStore((s) => s.quickViewProduct)
  const close = useUIStore((s) => s.closeQuickView)
  const { addToCart } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    if (!product) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [product, close])

  const handleAddToCart = () => {
    if (!product) return
    addToCart(product)
    close()
  }

  const handleGoToDetail = () => {
    if (!product) return
    navigate(`/products/${product.slug}`)
    close()
  }

  return (
    <AnimatePresence>
      {product && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Modal */}
          <motion.div
            key="modal"
            role="dialog"
            aria-modal="true"
            aria-label={`Vista rápida: ${product.name}`}
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="pointer-events-auto w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden flex flex-col sm:flex-row max-h-[90vh]">
              {/* Image */}
              <div className="relative sm:w-56 sm:flex-shrink-0 aspect-square sm:aspect-auto bg-slate-100 dark:bg-slate-800">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  width={224}
                  height={224}
                />
                {product.badge && (
                  <div className="absolute top-3 left-3">
                    <ProductBadge badge={product.badge} />
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="flex-1 p-5 flex flex-col gap-3 overflow-y-auto">
                {/* Close button */}
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[11px] uppercase tracking-widest font-medium text-slate-400">
                    {product.category}
                  </span>
                  <button
                    onClick={close}
                    aria-label="Cerrar vista rápida"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex-shrink-0"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                  {product.name}
                </h2>

                <RatingStars average={product.rating.average} count={product.rating.count} size="sm" showCount />

                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold font-mono text-slate-900 dark:text-white">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && product.originalPrice > product.price && (
                    <span className="text-sm font-mono text-slate-400 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>

                <InventoryBadge
                  status={product.inventory.status}
                  quantity={product.inventory.status === 'low_stock' ? product.inventory.quantity : undefined}
                />

                {product.price >= 500_000 && product.inventory.status !== 'out_of_stock' && (
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                    </svg>
                    Envío gratis
                  </p>
                )}

                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                  {product.description}
                </p>

                <div className="flex flex-col gap-2 mt-auto pt-1">
                  <Button
                    variant="primary"
                    size="md"
                    fullWidth
                    disabled={product.inventory.status === 'out_of_stock'}
                    onClick={handleAddToCart}
                  >
                    {product.inventory.status === 'out_of_stock' ? 'Agotado' : 'Añadir al carrito'}
                  </Button>
                  <button
                    onClick={handleGoToDetail}
                    className="text-sm text-primary-600 dark:text-primary-400 hover:underline text-center font-medium"
                  >
                    Ver producto completo
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
