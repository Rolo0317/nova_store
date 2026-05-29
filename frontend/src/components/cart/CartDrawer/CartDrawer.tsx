import { useEffect, useRef } from 'react'
import { useCartStore } from '@/store/cartStore'
import CartItem from '@/components/cart/CartItem/CartItem'
import CartSummary from '@/components/cart/CartSummary/CartSummary'
import { Button } from '@/components/ui'

export default function CartDrawer() {
  const isOpen        = useCartStore((s) => s.isOpen)
  const items         = useCartStore((s) => s.items)
  const closeCart     = useCartStore((s) => s.closeCart)
  const removeItem    = useCartStore((s) => s.removeItem)
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const subtotal      = useCartStore((s) => s.subtotal())
  const totalItems    = useCartStore((s) => s.totalItems())

  // Close on Escape
  const closeRef = useRef(closeCart)
  closeRef.current = closeCart
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeRef.current()
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [])

  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={closeCart}
        className={
          isOpen
            ? 'fixed inset-0 z-40 bg-black/40 backdrop-blur-sm animate-fade-in'
            : 'hidden'
        }
      />

      {/* Drawer panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Carrito de compras"
        className={[
          'fixed top-0 right-0 z-50 h-full w-full max-w-md',
          'bg-white dark:bg-slate-900 shadow-2xl',
          'flex flex-col transition-transform duration-300 ease-out',
          isOpen ? 'translate-x-0' : 'translate-x-full',
        ].join(' ')}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex-shrink-0">
          <h2 className="font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
            Carrito
            {totalItems > 0 && (
              <span className="text-sm font-normal text-slate-500 dark:text-slate-400">
                ({totalItems} {totalItems === 1 ? 'artículo' : 'artículos'})
              </span>
            )}
          </h2>
          <button
            type="button"
            aria-label="Cerrar carrito"
            onClick={closeCart}
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Empty state */}
        {items.length === 0 && (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6 text-center">
            <div className="w-20 h-20 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.25} stroke="currentColor" className="w-10 h-10 text-slate-400 dark:text-slate-500" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-slate-800 dark:text-slate-200">Tu carrito está vacío</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Agrega productos para verlos aquí
              </p>
            </div>
            <Button variant="outline" size="md" onClick={closeCart}>
              Ver catálogo
            </Button>
          </div>
        )}

        {/* Items list */}
        {items.length > 0 && (
          <ul
            aria-label="Productos en el carrito"
            className="flex-1 overflow-y-auto px-5 thin-scrollbar"
          >
            {items.map((item) => (
              <CartItem
                key={item.productId}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeItem}
              />
            ))}
          </ul>
        )}

        {/* Summary — only when there are items */}
        {items.length > 0 && (
          <CartSummary subtotal={subtotal} onClose={closeCart} />
        )}
      </div>
    </>
  )
}
