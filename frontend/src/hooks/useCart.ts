import { useCallback } from 'react'
import { useCartStore } from '@/store/cartStore'
import { useUIStore } from '@/store/uiStore'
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

  const showToast = useUIStore((s) => s.showToast)

  // Stable reference — Zustand actions don't change between renders
  const addToCart = useCallback((product: Product, variants?: Record<string, string>) => {
    addItem(product, variants)
    openCart()
    showToast(`"${product.name}" añadido al carrito`)
  }, [addItem, openCart, showToast])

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
