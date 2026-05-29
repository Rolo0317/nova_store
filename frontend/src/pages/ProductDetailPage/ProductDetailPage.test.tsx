import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import ProductDetailPage from './ProductDetailPage'
import type { Product } from '@/types/product'

// ── Mocks ────────────────────────────────────────────────────────────────────

vi.mock('@/hooks/useProduct', () => ({ useProduct: vi.fn() }))
vi.mock('@/hooks/useCart',    () => ({ useCart: vi.fn() }))
vi.mock('@/store/uiStore',    () => ({
  useUIStore: () => ({ isDarkMode: false, toggleDarkMode: vi.fn(), isMobileMenuOpen: false, toggleMobileMenu: vi.fn() }),
}))
vi.mock('@/store/cartStore', () => ({
  useCartStore: (sel?: (s: { toggleCart: () => void; totalItems: () => number }) => unknown) => {
    const store = { toggleCart: vi.fn(), totalItems: () => 0 }
    return sel ? sel(store) : store
  },
}))

import { useProduct } from '@/hooks/useProduct'
import { useCart }    from '@/hooks/useCart'

// ── Fixtures ─────────────────────────────────────────────────────────────────

const mockAddToCart = vi.fn()

const fullProduct: Product = {
  id: 'p-001',
  name: 'Laptop UltraSlim Pro',
  slug: 'laptop-ultraslim-pro',
  description: 'Potencia profesional en un chasis delgado.',
  longDescription: 'Descripción larga del laptop con mucho más detalle.',
  price: 3499000,
  originalPrice: 3999000,
  category: 'electronica',
  images: [
    'https://picsum.photos/seed/1/600/600',
    'https://picsum.photos/seed/2/600/600',
    'https://picsum.photos/seed/3/600/600',
  ],
  rating: { average: 4.8, count: 312 },
  inventory: { status: 'in_stock', quantity: 10 },
  variants: [
    {
      type: 'storage',
      label: 'Almacenamiento',
      options: [
        { label: '256 GB', value: '256gb', available: true },
        { label: '512 GB', value: '512gb', available: true },
        { label: '1 TB',   value: '1tb',   available: false },
      ],
    },
  ],
  badge: 'sale',
  tags: ['laptop', 'ultraslim'],
  relatedIds: [],
  createdAt: '2026-01-01T00:00:00.000Z',
}

function mockLoading() {
  vi.mocked(useProduct).mockReturnValue({ product: null, related: [], isLoading: true,  error: null })
  vi.mocked(useCart).mockReturnValue({ addToCart: mockAddToCart } as ReturnType<typeof useCart>)
}

function mockLoaded(overrides: Partial<Product> = {}, related: Product[] = []) {
  const product = { ...fullProduct, ...overrides }
  vi.mocked(useProduct).mockReturnValue({ product, related, isLoading: false, error: null })
  vi.mocked(useCart).mockReturnValue({ addToCart: mockAddToCart } as ReturnType<typeof useCart>)
}

function mockError() {
  vi.mocked(useProduct).mockReturnValue({ product: null, related: [], isLoading: false, error: new Error('Not found') })
  vi.mocked(useCart).mockReturnValue({ addToCart: mockAddToCart } as ReturnType<typeof useCart>)
}

function renderPage(slug = 'laptop-ultraslim-pro') {
  return render(
    <MemoryRouter initialEntries={[`/products/${slug}`]}>
      <Routes>
        <Route path="/products/:slug" element={<ProductDetailPage />} />
        <Route path="/" element={<div>Catálogo</div>} />
      </Routes>
    </MemoryRouter>,
  )
}

// ── Tests ────────────────────────────────────────────────────────────────────

describe('ProductDetailPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('muestra el skeleton mientras carga', () => {
    mockLoading()
    renderPage()
    expect(screen.getByRole('status', { name: /cargando detalle/i })).toBeInTheDocument()
  })

  it('muestra el estado de error cuando el producto no existe', () => {
    mockError()
    renderPage()
    expect(screen.getByText('Producto no encontrado')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /volver al catálogo/i })).toBeInTheDocument()
  })

  it('renderiza el nombre y precio del producto', () => {
    mockLoaded()
    renderPage()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Laptop UltraSlim Pro')
    expect(screen.getByText(/\$\s*3\.499\.000/)).toBeInTheDocument()
  })

  it('muestra el precio original tachado y el porcentaje de descuento', () => {
    mockLoaded()
    renderPage()
    expect(screen.getByText(/\$\s*3\.999\.000/)).toBeInTheDocument()
    expect(screen.getByText(/-\d+%/)).toBeInTheDocument()
  })

  it('muestra el badge del producto', () => {
    mockLoaded()
    renderPage()
    expect(screen.getByText('Oferta')).toBeInTheDocument()
  })

  it('muestra el rating con conteo', () => {
    mockLoaded()
    renderPage()
    expect(screen.getByRole('img', { name: /4\.8 de 5 estrellas/i })).toBeInTheDocument()
  })

  it('muestra el badge de inventario', () => {
    mockLoaded()
    renderPage()
    expect(screen.getByText('En stock')).toBeInTheDocument()
  })

  it('renderiza las opciones de variante', () => {
    mockLoaded()
    renderPage()
    expect(screen.getByRole('group', { name: /almacenamiento/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /256 GB/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /512 GB/i })).toBeInTheDocument()
  })

  it('la opción de variante no disponible está deshabilitada', () => {
    mockLoaded()
    renderPage()
    expect(screen.getByRole('button', { name: /1 TB.*agotado/i })).toBeDisabled()
  })

  it('seleccionar una variante actualiza el estado visual', async () => {
    mockLoaded()
    renderPage()
    const btn = screen.getByRole('button', { name: /256 GB/i })
    await userEvent.click(btn)
    expect(btn).toHaveAttribute('aria-pressed', 'true')
  })

  it('clicar "Añadir al carrito" llama a addToCart', async () => {
    mockLoaded()
    renderPage()
    await userEvent.click(screen.getByRole('button', { name: /añadir.*carrito/i }))
    expect(mockAddToCart).toHaveBeenCalledTimes(1)
    expect(mockAddToCart).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'p-001' }),
      expect.any(Object),
    )
  })

  it('deshabilita "Añadir al carrito" cuando está agotado', () => {
    mockLoaded({ inventory: { status: 'out_of_stock', quantity: 0 } })
    renderPage()
    // "Producto agotado" es el aria-label exacto del CTA (excluye la variante "1 TB (agotado)")
    expect(screen.getByRole('button', { name: 'Producto agotado' })).toBeDisabled()
  })

  it('muestra la sección de productos relacionados cuando existen', () => {
    const related = [{ ...fullProduct, id: 'p-002', name: 'Laptop Related', slug: 'laptop-related' }]
    mockLoaded({}, related)
    renderPage()
    expect(screen.getByRole('region', { name: /relacionados/i })).toBeInTheDocument()
    expect(screen.getByText('Laptop Related')).toBeInTheDocument()
  })

  it('no muestra la sección relacionados cuando la lista está vacía', () => {
    mockLoaded({}, [])
    renderPage()
    expect(screen.queryByRole('region', { name: /relacionados/i })).not.toBeInTheDocument()
  })

  it('muestra el breadcrumb con enlace al catálogo', () => {
    mockLoaded()
    renderPage()
    expect(screen.getByRole('navigation', { name: /ruta de navegación/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Catálogo' })).toBeInTheDocument()
  })

  it('muestra las miniaturas cuando hay más de una imagen', () => {
    mockLoaded()
    renderPage()
    expect(screen.getByRole('tablist', { name: /imágenes del producto/i })).toBeInTheDocument()
    const thumbs = screen.getAllByRole('tab')
    expect(thumbs).toHaveLength(3)
  })

  it('cambia la imagen principal al clicar una miniatura', async () => {
    mockLoaded()
    renderPage()
    const thumbs = screen.getAllByRole('tab')
    await userEvent.click(thumbs[1])
    expect(thumbs[1]).toHaveAttribute('aria-selected', 'true')
    expect(thumbs[0]).toHaveAttribute('aria-selected', 'false')
  })
})
