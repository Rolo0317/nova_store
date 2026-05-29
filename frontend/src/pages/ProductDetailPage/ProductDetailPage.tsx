import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import Header from '@/components/layout/Header/Header'
import { useRecentlyViewedStore } from '@/store/recentlyViewedStore'
import ProductGallery from '@/components/product/ProductGallery/ProductGallery'
import VariantSelector from '@/components/product/VariantSelector/VariantSelector'
import ProductGrid from '@/components/product/ProductGrid/ProductGrid'
import { Button, RatingStars, ProductBadge, InventoryBadge, SkeletonProductDetail, EmptyState } from '@/components/ui'
import { useProduct } from '@/hooks/useProduct'
import { useCart } from '@/hooks/useCart'
import { formatPrice, discountPercent } from '@/utils/currency'

export default function ProductDetailPage() {
  const { slug = '' } = useParams()
  const { product, related, isLoading, error } = useProduct(slug)
  const { addToCart } = useCart()
  const addToRecentlyViewed = useRecentlyViewedStore((s) => s.add)
  const recentlyViewed = useRecentlyViewedStore((s) =>
    s.products.filter((p) => p.id !== product?.id).slice(0, 4),
  )

  // Registra el producto como visto al cargar
  useEffect(() => {
    if (product) addToRecentlyViewed(product)
  }, [product, addToRecentlyViewed])

  // Track selected variant per type
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({})
  const [addedFeedback, setAddedFeedback] = useState(false)

  const handleVariantChange = (type: string, value: string) => {
    setSelectedVariants((prev) => ({ ...prev, [type]: value }))
  }

  const handleAddToCart = () => {
    if (!product) return
    addToCart(product, selectedVariants)
    setAddedFeedback(true)
    setTimeout(() => setAddedFeedback(false), 2000)
  }

  const isOutOfStock = product?.inventory.status === 'out_of_stock'
  const hasDiscount =
    product?.originalPrice !== undefined && product.originalPrice > product.price
  const discount = hasDiscount
    ? discountPercent(product!.originalPrice!, product!.price)
    : 0

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Loading skeleton */}
        {isLoading && (
          <div>
            {/* Breadcrumb skeleton */}
            <div className="h-4 w-48 rounded skeleton mb-6" />
            <SkeletonProductDetail />
          </div>
        )}

        {/* Error / not found */}
        {!isLoading && (error || !product) && (
          <EmptyState
            icon="🔍"
            title="Producto no encontrado"
            description="Es posible que el producto haya sido eliminado o el enlace sea incorrecto."
            action={
              <Link to="/">
                <Button variant="primary">Volver al catálogo</Button>
              </Link>
            }
          />
        )}

        {/* Product detail */}
        {!isLoading && product && (
          <>
            {/* Breadcrumb */}
            <nav aria-label="Ruta de navegación" className="mb-6">
              <ol className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <li>
                  <Link to="/" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                    Catálogo
                  </Link>
                </li>
                <li aria-hidden="true">›</li>
                <li className="text-slate-900 dark:text-white font-medium truncate max-w-xs">
                  {product.name}
                </li>
              </ol>
            </nav>

            {/* Main layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Gallery */}
              <div>
                <ProductGallery images={product.images} productName={product.name} />
              </div>

              {/* Details */}
              <div className="flex flex-col gap-5">
                {/* Category + badges */}
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs uppercase tracking-wider font-medium text-slate-500 dark:text-slate-400">
                    {product.category}
                  </span>
                  {product.badge && <ProductBadge badge={product.badge} />}
                </div>

                {/* Name */}
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white leading-snug">
                  {product.name}
                </h1>

                {/* Rating */}
                <div className="flex items-center gap-3">
                  <RatingStars
                    average={product.rating.average}
                    count={product.rating.count}
                    size="md"
                    showCount
                  />
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-mono font-bold text-slate-900 dark:text-white">
                    {formatPrice(product.price)}
                  </span>
                  {hasDiscount && (
                    <>
                      <span className="font-mono text-lg text-slate-400 line-through">
                        {formatPrice(product.originalPrice!)}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-accent-400 text-white">
                        -{discount}%
                      </span>
                    </>
                  )}
                </div>

                {/* Inventory */}
                <div>
                  <InventoryBadge
                    status={product.inventory.status}
                    quantity={
                      product.inventory.status === 'low_stock'
                        ? product.inventory.quantity
                        : undefined
                    }
                  />
                </div>

                {/* Short description */}
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {product.description}
                </p>

                {/* Variant selector */}
                {product.variants.length > 0 && (
                  <VariantSelector
                    variants={product.variants}
                    selected={selectedVariants}
                    onChange={handleVariantChange}
                  />
                )}

                {/* Add to cart */}
                <div className="flex flex-col gap-2 pt-1">
                  <Button
                    variant={isOutOfStock ? 'outline' : 'primary'}
                    size="lg"
                    fullWidth
                    disabled={isOutOfStock}
                    loading={addedFeedback}
                    onClick={handleAddToCart}
                    aria-label={
                      isOutOfStock
                        ? 'Producto agotado'
                        : `Añadir ${product.name} al carrito`
                    }
                    iconLeft={
                      !isOutOfStock && !addedFeedback ? (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                        </svg>
                      ) : undefined
                    }
                  >
                    {isOutOfStock
                      ? 'Agotado'
                      : addedFeedback
                      ? '¡Añadido!'
                      : 'Añadir al carrito'}
                  </Button>
                </div>

                {/* Long description */}
                {product.longDescription && (
                  <details className="group border-t border-slate-200 dark:border-slate-800 pt-5">
                    <summary className="flex items-center justify-between cursor-pointer list-none text-sm font-semibold text-slate-700 dark:text-slate-300 select-none">
                      Descripción detallada
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 transition-transform group-open:rotate-180" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                      </svg>
                    </summary>
                    <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {product.longDescription}
                    </p>
                  </details>
                )}

                {/* Tags */}
                {product.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 border-t border-slate-200 dark:border-slate-800 pt-5">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Related products */}
            {related.length > 0 && (
              <section className="mt-16" aria-label="Productos relacionados">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
                  Productos relacionados
                </h2>
                <ProductGrid
                  products={related}
                  isLoading={false}
                  skeletonCount={4}
                  onAddToCart={(p) => addToCart(p)}
                />
              </section>
            )}

            {/* Recently viewed */}
            {recentlyViewed.length > 0 && (
              <section className="mt-16" aria-label="Vistos recientemente">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-slate-400" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  </svg>
                  Vistos recientemente
                </h2>
                <ProductGrid
                  products={recentlyViewed}
                  isLoading={false}
                  skeletonCount={4}
                  onAddToCart={(p) => addToCart(p)}
                />
              </section>
            )}
          </>
        )}
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 py-6 mt-auto">
        <p className="text-center text-xs text-slate-400 dark:text-slate-600">
          © 2026 Nova Store · Prueba técnica Locatel
        </p>
      </footer>
    </div>
  )
}
