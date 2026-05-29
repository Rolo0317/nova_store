import { useState, useEffect } from 'react'
import { productsApi } from '@/api/products'
import type { Product } from '@/types/product'

interface UseProductResult {
  product: Product | null
  related: Product[]
  isLoading: boolean
  error: Error | null
}

export function useProduct(slug: string): UseProductResult {
  const [product, setProduct] = useState<Product | null>(null)
  const [related, setRelated] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    if (!slug) return

    let cancelled = false
    setIsLoading(true)
    setProduct(null)
    setRelated([])

    productsApi
      .getBySlug(slug)
      .then(async (p) => {
        if (cancelled) return
        setProduct(p)
        setError(null)
        const rel = await productsApi.getRelated(p.id).catch(() => [])
        if (!cancelled) setRelated(rel)
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err)
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [slug])

  return { product, related, isLoading, error }
}
