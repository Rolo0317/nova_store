import { SkeletonProductCard } from '@/components/ui'
import ProductCard from '@/components/product/ProductCard/ProductCard'
import type { Product } from '@/types/product'

interface ProductGridProps {
  products: Product[]
  isLoading: boolean
  skeletonCount?: number
  onAddToCart?: (product: Product) => void
}

export default function ProductGrid({
  products,
  isLoading,
  skeletonCount = 8,
  onAddToCart,
}: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
      {isLoading
        ? Array.from({ length: skeletonCount }, (_, i) => (
            <SkeletonProductCard key={i} />
          ))
        : products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              staggerIndex={index}
            />
          ))}
    </div>
  )
}
