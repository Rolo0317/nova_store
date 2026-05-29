import type { Product } from './product'

export interface CartItem {
  productId: string
  product: Product
  quantity: number
  selectedVariants: Record<string, string>
}

export interface CartState {
  items: CartItem[]
  isOpen: boolean
  addItem: (product: Product, variants?: Record<string, string>) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  openCart: () => void
  closeCart: () => void
  toggleCart: () => void
  totalItems: () => number
  subtotal: () => number
}
