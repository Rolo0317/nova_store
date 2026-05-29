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

  const addToCart = (product: Product, variants?: Record<string, string>) => {
    addItem(product, variants)
    openCart()
    showToast(`"${product.name}" añadido al carrito`)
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
