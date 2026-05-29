import { memo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ProductBadge, InventoryBadge, Button, RatingStars } from '@/components/ui'
import { formatPrice, discountPercent } from '@/utils/currency'
import { cn } from '@/utils/cn'
import type { Product } from '@/types/product'

interface ProductCardProps {
  product: Product
  onAddToCart?: (product: Product) => void
  staggerIndex?: number
}

function ProductCard({ product, onAddToCart, staggerIndex = 0 }: ProductCardProps) {
  const navigate = useNavigate()
  const [imgError, setImgError] = useState(false)

  const isOutOfStock = product.inventory.status === 'out_of_stock'
  const hasDiscount = product.originalPrice !== undefined && product.originalPrice > product.price
  const discount = hasDiscount ? discountPercent(product.originalPrice!, product.price) : 0

  const handleCardClick = () => navigate(`/products/${product.slug}`)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation()
    onAddToCart?.(product)
  }

  return (
    <article
      onClick={handleCardClick}
      style={{ animationDelay: `${Math.min(staggerIndex, 11) * 55}ms` }}
      className={cn(
        'group relative flex flex-col',
        'bg-white dark:bg-slate-900',
        'rounded-2xl border border-slate-100 dark:border-slate-800',
        'shadow-sm cursor-pointer overflow-hidden',
        'animate-fade-in',
        'transition-all duration-300',
        'hover:-translate-y-1',
        'hover:shadow-[0_12px_32px_rgba(108,99,255,0.12)]',
        'dark:hover:shadow-[0_12px_32px_rgba(108,99,255,0.22)]',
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

        {/* Promotional badge */}
        {product.badge && (
          <div className="absolute top-2.5 left-2.5">
            <ProductBadge badge={product.badge} />
          </div>
        )}

        {/* Discount badge */}
        {hasDiscount && (
          <div className="absolute top-2.5 right-2.5">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-accent-400 text-white">
              -{discount}%
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col gap-2.5 p-4 flex-1">
        {/* Category + Inventory */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-medium uppercase tracking-[0.07em] text-slate-400 dark:text-slate-500 truncate">
            {product.category}
          </span>
          <InventoryBadge
            status={product.inventory.status}
            quantity={product.inventory.status === 'low_stock' ? product.inventory.quantity : undefined}
          />
        </div>

        {/* Name */}
        <h3 className="text-[15px] font-semibold leading-snug line-clamp-2 text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
          {product.name}
        </h3>

        {/* Rating */}
        <RatingStars
          average={product.rating.average}
          count={product.rating.count}
          size="sm"
          showCount
        />

        {/* Free shipping — shown when price >= $500.000 COP */}
        {product.price >= 500_000 && !isOutOfStock && (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
            </svg>
            Envio gratis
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
    </article>
  )
}

export default memo(ProductCard)
