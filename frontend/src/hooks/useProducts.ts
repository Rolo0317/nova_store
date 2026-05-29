import { useState, useEffect, useMemo, useCallback } from 'react'
import { productsApi } from '@/api/products'
import { useFiltersStore } from '@/store/filtersStore'
import { useDebounce } from './useDebounce'
import type { Product, PaginatedProducts } from '@/types/product'

interface UseProductsResult {
  products: Product[]
  total: number
  totalPages: number
  isLoading: boolean
  error: Error | null
  refetch: () => void
}

export function useProducts(): UseProductsResult {
  const filters = useFiltersStore()
  const debouncedSearch = useDebounce(filters.search, 300)

  const [data, setData] = useState<PaginatedProducts | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const [tick, setTick] = useState(0)

  // Memoize fetch key — only recomputes when a filter value actually changes.
  // NOTE: prevKeyRef was intentionally removed. React StrictMode mounts components
  // twice: the first effect run stored the key in the ref, the second run found
  // prevKeyRef === fetchKey and returned early with no fetch. Removing the ref lets
  // the dependency array handle deduplication; the `cancelled` flag handles
  // concurrent requests when deps change mid-flight.
  const fetchKey = useMemo(
    () =>
      JSON.stringify({
        search: debouncedSearch,
        categories: filters.categories,
        priceRange: filters.priceRange,
        inventoryStatus: filters.inventoryStatus,
        sortBy: filters.sortBy,
        page: filters.page,
        tick,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      debouncedSearch,
      filters.categories,
      filters.priceRange,
      filters.inventoryStatus,
      filters.sortBy,
      filters.page,
      tick,
    ],
  )

  useEffect(() => {
    let cancelled = false
    setIsLoading(true)

    productsApi
      .getAll({
        search: debouncedSearch || undefined,
        category: filters.categories[0] ?? undefined,
        minPrice: filters.priceRange[0] > 0 ? filters.priceRange[0] : undefined,
        maxPrice: filters.priceRange[1] < 4_000_000 ? filters.priceRange[1] : undefined,
        inventoryStatus: filters.inventoryStatus !== 'all' ? filters.inventoryStatus : undefined,
        sortBy: filters.sortBy,
        page: filters.page,
      })
      .then((result) => {
        if (!cancelled) {
          setData(result)
          setError(null)
        }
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchKey])

  const refetch = useCallback(() => setTick((t) => t + 1), [])

  return {
    products: data?.data ?? [],
    total: data?.total ?? 0,
    totalPages: data?.totalPages ?? 0,
    isLoading,
    error,
    refetch,
  }
}
