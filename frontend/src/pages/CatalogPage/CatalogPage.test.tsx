import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import CatalogPage from './CatalogPage'
import type { Product } from '@/types/product'

// ── Mocks ────────────────────────────────────────────────────────────────────

vi.mock('@/hooks/useProducts', () => ({
  useProducts: vi.fn(),
}))

vi.mock('@/hooks/useCart', () => ({
  useCart: () => ({ addToCart: vi.fn() }),
}))

// Header and FilterDrawer use uiStore — stub with selector support to avoid jsdom issues
vi.mock('@/store/uiStore', () => {
  const store = {
    isDarkMode: false,
    toggleDarkMode: vi.fn(),
    isMobileMenuOpen: false,
    toggleMobileMenu: vi.fn(),
    closeMobileMenu: vi.fn(),
    isFilterSidebarOpen: false,
    toggleFilterSidebar: vi.fn(),
    closeFilterSidebar: vi.fn(),
    toastMessage: null,
    showToast: vi.fn(),
    hideToast: vi.fn(),
    quickViewProduct: null,
    openQuickView: vi.fn(),
    closeQuickView: vi.fn(),
  }
  return {
    useUIStore: (selector?: (s: typeof store) => unknown) =>
      selector ? selector(store) : store,
  }
})

// CartIcon uses cartStore
vi.mock('@/store/cartStore', () => ({
  useCartStore: (selector?: (s: { toggleCart: () => void; totalItems: () => number }) => unknown) => {
    const store = { toggleCart: vi.fn(), totalItems: () => 0 }
    return selector ? selector(store) : store
  },
}))

import { useProducts } from '@/hooks/useProducts'

// ── Helpers ──────────────────────────────────────────────────────────────────

const makeProduct = (id: string): Product => ({
  id,
  name: `Producto ${id}`,
  slug: `producto-${id}`,
  description: 'Desc',
  longDescription: 'Descripción larga',
  price: 100000,
  category: 'Electrónica',
  images: [`https://picsum.photos/400/400?random=${id}`],
  rating: { average: 4.0, count: 10 },
  inventory: { status: 'in_stock', quantity: 5 },
  variants: [],
  tags: [],
  relatedIds: [],
  createdAt: '2026-01-01T00:00:00.000Z',
})

function renderPage() {
  return render(
    <MemoryRouter>
      <CatalogPage />
    </MemoryRouter>,
  )
}

function mockUseProducts(overrides: Partial<ReturnType<typeof useProducts>>) {
  vi.mocked(useProducts).mockReturnValue({
    products: [],
    total: 0,
    totalPages: 0,
    isLoading: false,
    error: null,
    refetch: vi.fn(),
    ...overrides,
  })
}

// ── Tests ────────────────────────────────────────────────────────────────────

describe('CatalogPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('muestra skeletons mientras está cargando', () => {
    mockUseProducts({ isLoading: true, products: [] })
    renderPage()
    const skeletons = screen.getAllByRole('status', { name: /cargando producto/i })
    expect(skeletons.length).toBeGreaterThan(0)
  })

  it('muestra los productos cuando la carga termina', () => {
    const products = [makeProduct('1'), makeProduct('2'), makeProduct('3')]
    mockUseProducts({ products, total: 3 })
    renderPage()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Catálogo')
    products.forEach((p) => {
      expect(screen.getByText(p.name)).toBeInTheDocument()
    })
  })

  it('muestra el conteo de productos encontrados', () => {
    mockUseProducts({ products: [makeProduct('1')], total: 1 })
    renderPage()
    expect(screen.getByText('1 producto encontrado')).toBeInTheDocument()
  })

  it('muestra EmptyState cuando no hay productos', () => {
    mockUseProducts({ products: [], total: 0, isLoading: false })
    renderPage()
    expect(screen.getByText('Sin resultados')).toBeInTheDocument()
  })

  it('muestra EmptyState de error cuando hay un error', () => {
    mockUseProducts({ error: new Error('Network error'), products: [], isLoading: false })
    renderPage()
    expect(screen.getByText('Error al cargar productos')).toBeInTheDocument()
  })

  it('no muestra skeletons cuando los datos ya cargaron', () => {
    mockUseProducts({ products: [makeProduct('1')], isLoading: false })
    renderPage()
    expect(screen.queryByRole('status', { name: /cargando producto/i })).not.toBeInTheDocument()
  })
})
