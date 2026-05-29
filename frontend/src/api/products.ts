import { apiClient } from './client'
import type { PaginatedProducts, Product } from '@/types/product'
import type { FiltersState } from '@/types/filters'

type ProductFilters = Partial<
  Omit<FiltersState, 'categories' | 'priceRange'> & {
    category: string
    minPrice: number
    maxPrice: number
  }
>

function buildQuery(filters: ProductFilters): string {
  const params = new URLSearchParams()
  if (filters.search) params.set('search', filters.search)
  if (filters.category) params.set('category', filters.category)
  if (filters.minPrice !== undefined) params.set('minPrice', String(filters.minPrice))
  if (filters.maxPrice !== undefined) params.set('maxPrice', String(filters.maxPrice))
  if (filters.inventoryStatus && filters.inventoryStatus !== 'all')
    params.set('status', filters.inventoryStatus)
  if (filters.sortBy) params.set('sort', filters.sortBy)
  if (filters.page) params.set('page', String(filters.page))
  return params.toString() ? `?${params.toString()}` : ''
}

export const productsApi = {
  getAll: (filters: ProductFilters = {}) =>
    apiClient.get<PaginatedProducts>(`/api/products${buildQuery(filters)}`),

  getById: (id: string) => apiClient.get<Product>(`/api/products/${id}`),

  getBySlug: (slug: string) => apiClient.get<Product>(`/api/products/slug/${slug}`),

  getRelated: (id: string) => apiClient.get<Product[]>(`/api/products/${id}/related`),
}
