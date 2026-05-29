import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CartDrawer from './CartDrawer'
import { useCartStore } from '@/store/cartStore'
import type { Product } from '@/types/product'

// ── Fixtures ─────────────────────────────────────────────────────────────────

const mockProduct: Product = {
  id: 'p-001',
  name: 'Laptop UltraSlim Pro',
  slug: 'laptop-ultraslim-pro',
  description: 'Desc',
  longDescription: 'Long desc',
  price: 3499000,
  category: 'electronica',
  images: ['https://picsum.photos/seed/1/600/600'],
  rating: { average: 4.8, count: 100 },
  inventory: { status: 'in_stock', quantity: 10 },
  variants: [],
  tags: [],
  relatedIds: [],
  createdAt: '2026-01-01T00:00:00.000Z',
}

const mockProduct2: Product = {
  ...mockProduct,
  id: 'p-002',
  name: 'Auriculares Sony',
  slug: 'auriculares-sony',
  price: 1299000,
  inventory: { status: 'in_stock', quantity: 5 },
}

function renderDrawer() {
  return render(<CartDrawer />)
}

// ── Tests ────────────────────────────────────────────────────────────────────

describe('CartDrawer', () => {
  beforeEach(() => {
    // Reset the store to a clean state
    const store = useCartStore.getState()
    store.clearCart()
    store.closeCart()
  })

  it('no muestra el panel cuando está cerrado', () => {
    renderDrawer()
    const dialog = screen.getByRole('dialog', { name: /carrito de compras/i })
    expect(dialog).toHaveClass('translate-x-full')
  })

  it('muestra el panel cuando está abierto', () => {
    useCartStore.getState().openCart()
    renderDrawer()
    const dialog = screen.getByRole('dialog', { name: /carrito de compras/i })
    expect(dialog).toHaveClass('translate-x-0')
  })

  it('muestra el estado vacío cuando no hay artículos', () => {
    useCartStore.getState().openCart()
    renderDrawer()
    expect(screen.getByText('Tu carrito está vacío')).toBeInTheDocument()
  })

  it('muestra los artículos del carrito cuando hay productos', () => {
    const store = useCartStore.getState()
    store.addItem(mockProduct)
    store.addItem(mockProduct2)
    store.openCart()
    renderDrawer()

    expect(screen.getByText('Laptop UltraSlim Pro')).toBeInTheDocument()
    expect(screen.getByText('Auriculares Sony')).toBeInTheDocument()
  })

  it('cierra el drawer al clicar el botón X', async () => {
    useCartStore.getState().openCart()
    renderDrawer()

    await userEvent.click(screen.getByRole('button', { name: /cerrar carrito/i }))
    expect(useCartStore.getState().isOpen).toBe(false)
  })

  it('elimina un artículo al clicar el botón de eliminar', async () => {
    const store = useCartStore.getState()
    store.addItem(mockProduct)
    store.openCart()
    renderDrawer()

    await userEvent.click(screen.getByRole('button', { name: /eliminar laptop/i }))
    expect(useCartStore.getState().items).toHaveLength(0)
  })

  it('incrementa la cantidad al clicar +', async () => {
    const store = useCartStore.getState()
    store.addItem(mockProduct)
    store.openCart()
    renderDrawer()

    await userEvent.click(screen.getByRole('button', { name: /aumentar cantidad/i }))
    expect(useCartStore.getState().items[0].quantity).toBe(2)
  })

  it('decrementa la cantidad al clicar −', async () => {
    const store = useCartStore.getState()
    store.addItem(mockProduct)
    store.addItem(mockProduct) // quantity = 2
    store.openCart()
    renderDrawer()

    await userEvent.click(screen.getByRole('button', { name: /reducir cantidad/i }))
    expect(useCartStore.getState().items[0].quantity).toBe(1)
  })

  it('elimina el artículo cuando la cantidad llega a 0', async () => {
    const store = useCartStore.getState()
    store.addItem(mockProduct) // quantity = 1
    store.openCart()
    renderDrawer()

    // − button disabled at quantity=1 (min=1), so decrease via updateQuantity directly
    store.updateQuantity(mockProduct.id, 0)
    expect(useCartStore.getState().items).toHaveLength(0)
  })

  it('muestra el subtotal correctamente', () => {
    const store = useCartStore.getState()
    store.addItem(mockProduct)
    store.openCart()
    renderDrawer()

    // $3.499.000 aparece en CartItem (precio de línea), subtotal y total → usamos getAllByText
    const priceEls = screen.getAllByText(/\$\s*3\.499\.000/)
    expect(priceEls.length).toBeGreaterThanOrEqual(1)
  })

  it('muestra "Envío gratis" cuando el subtotal supera $500.000', () => {
    const store = useCartStore.getState()
    store.addItem(mockProduct) // $3.499.000 > $500.000
    store.openCart()
    renderDrawer()

    expect(screen.getByText(/envío gratis aplicado/i)).toBeInTheDocument()
    expect(screen.getByText('Gratis')).toBeInTheDocument()
  })

  it('muestra el progreso de envío gratis cuando el subtotal es menor a $500.000', () => {
    const cheapProduct: typeof mockProduct = {
      ...mockProduct,
      id: 'p-cheap',
      name: 'Libro básico',
      price: 29900, // bien por debajo de $500.000
      inventory: { status: 'in_stock', quantity: 99 },
    }
    const store = useCartStore.getState()
    store.addItem(cheapProduct)
    store.openCart()
    renderDrawer()

    expect(screen.getByText(/te faltan/i)).toBeInTheDocument()
  })

  it('muestra el conteo de artículos en el header', () => {
    const store = useCartStore.getState()
    store.addItem(mockProduct)
    store.addItem(mockProduct2)
    store.openCart()
    renderDrawer()

    expect(screen.getByText(/2 artículos/)).toBeInTheDocument()
  })

  it('el botón − está deshabilitado cuando la cantidad es 1', () => {
    const store = useCartStore.getState()
    store.addItem(mockProduct)
    store.openCart()
    renderDrawer()

    expect(screen.getByRole('button', { name: /reducir cantidad/i })).toBeDisabled()
  })

  it('el botón + está deshabilitado cuando se alcanza el stock máximo', () => {
    const store = useCartStore.getState()
    // Add product up to max stock (10)
    for (let i = 0; i < 10; i++) store.addItem(mockProduct)
    store.openCart()
    renderDrawer()

    expect(useCartStore.getState().items[0].quantity).toBe(10)
    expect(screen.getByRole('button', { name: /aumentar cantidad/i })).toBeDisabled()
  })
})
