import { memo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ProductBadge, InventoryBadge, Button, RatingStars } from '@/components/ui'
import { formatPrice, discountPercent } from '@/utils/currency'
import { cn } from '@/utils/cn'
import { useWishlistStore } from '@/store/wishlistStore'
import { useUIStore } from '@/store/uiStore'
import type { Product } from '@/types/product'

interface ProductCardProps {
  product: Product
  onAddToCart?: (product: Product) => void
  staggerIndex?: number
}

// Genera un número determinista basado en el ID del producto para simular
// señales de urgencia social de forma consistente entre renders.
function getSocialProof(productId: string) {
  const seed = parseInt(productId.replace('p-', '')) || 1
  const viewers = ((seed * 13 + 7) % 14) + 2   // 2–15
  const sold    = ((seed * 37 + 11) % 50) + 10  // 10–59
  return { viewers, sold }
}

function HeartIcon({ filled }: { filled: boolean }) {
  return filled ? (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-red-500" aria-hidden="true">
      <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4 text-slate-500 dark:text-slate-400" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
    </svg>
  )
}

function ProductCard({ product, onAddToCart, staggerIndex = 0 }: ProductCardProps) {
  const navigate = useNavigate()
  const [imgError, setImgError] = useState(false)

  const isWishlisted   = useWishlistStore((s) => s.isWishlisted(product.id))
  const toggleWishlist = useWishlistStore((s) => s.toggle)
  const openQuickView  = useUIStore((s) => s.openQuickView)

  const isOutOfStock = product.inventory.status === 'out_of_stock'
  const hasDiscount  = product.originalPrice !== undefined && product.originalPrice > product.price
  const discount     = hasDiscount ? discountPercent(product.originalPrice!, product.price) : 0
  const { viewers }  = getSocialProof(product.id)

  const handleCardClick = () => navigate(`/products/${product.slug}`)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation()
    onAddToCart?.(product)
  }

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation()
    toggleWishlist(product.id)
  }

  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation()
    openQuickView(product)
  }

  return (
    <motion.article
      onClick={handleCardClick}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(staggerIndex, 11) * 0.055, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      className={cn(
        'group relative flex flex-col',
        'bg-white dark:bg-slate-900',
        'rounded-2xl border border-slate-100 dark:border-slate-800',
        'shadow-sm cursor-pointer overflow-hidden',
        'transition-shadow duration-300',
        'hover:shadow-[0_12px_32px_rgba(108,99,255,0.14)]',
        'dark:hover:shadow-[0_12px_32px_rgba(108,99,255,0.24)]',
        'hover:border-primary-200 dark:hover:border-primary-800',
      )}
      aria-label={`${product.name} — ${formatPrice(product.price)}`}
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-800 flex-shrink-0">
        {imgError ? (
          <div className="w-full h-full flex items-center justify-center text-slate-300 dark:text-slate-600">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-12 h-12" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
            </svg>
          </div>
        ) : (
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            width={400}
            height={400}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}

        {/* Badges */}
        {product.badge && (
          <div className="absolute top-2.5 left-2.5">
            <ProductBadge badge={product.badge} />
          </div>
        )}
        {hasDiscount && (
          <div className="absolute top-2.5 right-2.5">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-accent-400 text-white">
              -{discount}%
            </span>
          </div>
        )}

        {/* Quick view — visible on hover */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            onClick={handleQuickView}
            className="w-full py-2 bg-primary-600/95 backdrop-blur-sm text-white text-xs font-semibold tracking-wide hover:bg-primary-700 transition-colors"
            aria-label={`Vista rápida: ${product.name}`}
          >
            Vista rápida
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-2.5 p-4 flex-1">
        {/* Category + Wishlist + Inventory */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-medium uppercase tracking-[0.07em] text-slate-400 dark:text-slate-500 truncate">
            {product.category}
          </span>
          <div className="flex items-center gap-1.5 flex-shrink-0">
            {/* Wishlist heart */}
            <motion.button
              onClick={handleWishlist}
              whileTap={{ scale: 0.8 }}
              aria-label={isWishlisted ? 'Quitar de favoritos' : 'Guardar en favoritos'}
              className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
            >
              <HeartIcon filled={isWishlisted} />
            </motion.button>
            <InventoryBadge
              status={product.inventory.status}
              quantity={product.inventory.status === 'low_stock' ? product.inventory.quantity : undefined}
            />
          </div>
        </div>

        {/* Name */}
        <h3 className="text-[15px] font-semibold leading-snug line-clamp-2 text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
          {product.name}
        </h3>

        {/* Rating */}
        <RatingStars average={product.rating.average} count={product.rating.count} size="sm" showCount />

        {/* Social proof — urgency signal */}
        {!isOutOfStock && (
          <p className="text-[11px] text-amber-600 dark:text-amber-400 font-medium flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3" aria-hidden="true">
              <path d="M10 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM1.49 15.326a.78.78 0 0 1-.358-.442 3 3 0 0 1 4.308-3.516 6.484 6.484 0 0 0-1.905 3.959c-.023.222-.014.442.025.654a4.97 4.97 0 0 1-2.07-.655ZM16.44 15.98a4.97 4.97 0 0 0 2.07-.654.78.78 0 0 0 .357-.442 3 3 0 0 0-4.308-3.517 6.484 6.484 0 0 1 1.907 3.96 2.32 2.32 0 0 1-.026.654ZM18 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM5.304 16.19a.844.844 0 0 1-.277-.71 5 5 0 0 1 9.947 0 .843.843 0 0 1-.277.71A6.975 6.975 0 0 1 10 18a6.974 6.974 0 0 1-4.696-1.81Z" />
            </svg>
            {viewers} personas lo están viendo
          </p>
        )}

        {/* Free shipping */}
        {product.price >= 500_000 && !isOutOfStock && (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
            </svg>
            Envío gratis
          </span>
        )}

        {/* Price */}
        <div className="flex items-baseline gap-2 mt-auto pt-1">
          <span className="text-lg font-bold font-mono text-slate-900 dark:text-white">
            {formatPrice(product.price)}
          </span>
          {hasDiscount && (
            <span className="text-xs font-mono text-slate-400 line-through">
              {formatPrice(product.originalPrice!)}
            </span>
          )}
        </div>

        {/* CTA */}
        <Button
          variant={isOutOfStock ? 'outline' : 'primary'}
          size="sm"
          fullWidth
          disabled={isOutOfStock}
          onClick={handleAddToCart}
          aria-label={isOutOfStock ? 'Producto agotado' : `Añadir ${product.name} al carrito`}
        >
          {isOutOfStock ? 'Agotado' : 'Añadir al carrito'}
        </Button>
      </div>
    </motion.article>
  )
}

export default memo(ProductCard)
