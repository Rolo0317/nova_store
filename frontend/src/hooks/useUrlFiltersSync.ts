import { useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useFiltersStore } from '@/store/filtersStore'
import type { SortOption } from '@/types/filters'
import type { InventoryStatus } from '@/types/product'

const MAX_PRICE = 4_000_000
const VALID_SORTS: SortOption[] = ['price_asc', 'price_desc', 'rating', 'name', 'newest']
const VALID_STATUS = ['all', 'in_stock', 'low_stock', 'out_of_stock']

// Reads URL params once on mount and hydrates the store.
// After that, watches store changes and writes them back to the URL.
export function useUrlFiltersSync() {
  const [searchParams, setSearchParams] = useSearchParams()
  const store = useFiltersStore()
  const initializedRef = useRef(false)

  // ── Mount: URL → store ──────────────────────────────────────────────────
  useEffect(() => {
    if (initializedRef.current) return
    initializedRef.current = true

    const search = searchParams.get('q') ?? ''
    const cats = searchParams.getAll('cat')
    const minP = Number(searchParams.get('minPrice') ?? 0)
    const maxP = Number(searchParams.get('maxPrice') ?? MAX_PRICE)
    const statusParam = searchParams.get('status') ?? 'all'
    const sortParam = searchParams.get('sort') ?? 'newest'
    const pageParam = Number(searchParams.get('page') ?? 1)

    if (search) store.setSearch(search)
    if (cats.length > 0) store.setCategories(cats)
    if (minP > 0 || maxP < MAX_PRICE) store.setPriceRange([minP, maxP])
    if (VALID_STATUS.includes(statusParam) && statusParam !== 'all')
      store.setInventoryStatus(statusParam as InventoryStatus)
    if (VALID_SORTS.includes(sortParam as SortOption) && sortParam !== 'newest')
      store.setSortBy(sortParam as SortOption)
    if (pageParam > 1) store.setPage(pageParam)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // ── Store → URL (runs every time store state changes) ──────────────────
  useEffect(() => {
    if (!initializedRef.current) return

    const params: Record<string, string | string[]> = {}

    if (store.search) params['q'] = store.search
    if (store.categories.length > 0) params['cat'] = store.categories
    if (store.priceRange[0] > 0) params['minPrice'] = String(store.priceRange[0])
    if (store.priceRange[1] < MAX_PRICE) params['maxPrice'] = String(store.priceRange[1])
    if (store.inventoryStatus !== 'all') params['status'] = store.inventoryStatus
    if (store.sortBy !== 'newest') params['sort'] = store.sortBy
    if (store.page > 1) params['page'] = String(store.page)

    setSearchParams(params as Record<string, string>, { replace: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    store.search,
    store.categories,
    store.priceRange,
    store.inventoryStatus,
    store.sortBy,
    store.page,
  ])
}
