export type InventoryStatus = 'in_stock' | 'low_stock' | 'out_of_stock'

export type ProductBadge = 'new' | 'sale' | 'hot' | 'limited'

export type VariantType = 'color' | 'size' | 'storage'

export interface VariantOption {
  label: string
  value: string
  available: boolean
}

export interface ProductVariant {
  type: VariantType
  label: string
  options: VariantOption[]
}

export interface ProductRating {
  average: number
  count: number
}

export interface ProductInventory {
  status: InventoryStatus
  quantity: number
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  longDescription: string
  price: number
  originalPrice?: number
  category: string
  images: string[]
  rating: ProductRating
  inventory: ProductInventory
  variants: ProductVariant[]
  badge?: ProductBadge
  tags: string[]
  relatedIds: string[]
  createdAt: string
}

export interface Category {
  id: string
  name: string
  slug: string
  icon: string
  count: number
}

export interface PaginatedProducts {
  data: Product[]
  total: number
  page: number
  limit: number
  totalPages: number
}
