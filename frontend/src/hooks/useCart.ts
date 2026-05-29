import { useCartStore } from '@/store/cartStore'
import type { Product } from '@/types/product'

export function useCart() {
  const {
    items,
    isOpen,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    openCart,
    closeCart,
    toggleCart,
    totalItems,
    subtotal,
  } = useCartStore()

  const addToCart = (product: Product, variants?: Record<string, string>) => {
    addItem(product, variants)
    openCart()
  }

  return {
    items,
    isOpen,
    addToCart,
    removeItem,
    updateQuantity,
    clearCart,
    openCart,
    closeCart,
    toggleCart,
    totalItems: totalItems(),
    subtotal: subtotal(),
  }
}
