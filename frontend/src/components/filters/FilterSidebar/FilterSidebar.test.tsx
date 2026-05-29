import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import FilterSidebar from './FilterSidebar'
import type { Category } from '@/types/product'

// ── Mocks ────────────────────────────────────────────────────────────────────

vi.mock('@/hooks/useCategories', () => ({
  useCategories: vi.fn(),
}))

import { useCategories } from '@/hooks/useCategories'

const mockCategories: Category[] = [
  { id: 'cat-1', name: 'Electrónica', slug: 'electronica', icon: '💻', count: 8 },
  { id: 'cat-2', name: 'Ropa',        slug: 'ropa',        icon: '👕', count: 7 },
  { id: 'cat-3', name: 'Hogar',       slug: 'hogar',       icon: '🏠', count: 6 },
]

function setup() {
  vi.mocked(useCategories).mockReturnValue({
    categories: mockCategories,
    isLoading: false,
    error: null,
  })
}

// Reset Zustand filtersStore between tests so state doesn't leak
import { useFiltersStore } from '@/store/filtersStore'

function renderSidebar() {
  return render(
    <MemoryRouter>
      <FilterSidebar />
    </MemoryRouter>,
  )
}

// ── Tests ────────────────────────────────────────────────────────────────────

describe('FilterSidebar', () => {
  beforeEach(() => {
    setup()
    useFiltersStore.getState().resetFilters()
    vi.clearAllMocks()
  })

  it('renderiza todos los grupos de filtros', () => {
    renderSidebar()
    // Los títulos de sección son h3 — usamos getAllByText para los que aparecen duplicados
    expect(screen.getByRole('heading', { level: 3, name: /búsqueda/i })).toBeInTheDocument()
    expect(screen.getAllByText(/ordenar por/i).length).toBeGreaterThanOrEqual(1)
    expect(screen.getByRole('heading', { level: 3, name: /categoría/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: /precio/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: /disponibilidad/i })).toBeInTheDocument()
  })

  it('muestra las categorías con sus iconos', () => {
    renderSidebar()
    expect(screen.getByLabelText(/Electrónica/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Ropa/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Hogar/i)).toBeInTheDocument()
  })

  it('selecciona y deselecciona una categoría', async () => {
    renderSidebar()
    const checkbox = screen.getByLabelText(/Electrónica/i)
    expect(checkbox).not.toBeChecked()

    await userEvent.click(checkbox)
    expect(checkbox).toBeChecked()
    expect(useFiltersStore.getState().categories).toContain('electronica')

    await userEvent.click(checkbox)
    expect(checkbox).not.toBeChecked()
    expect(useFiltersStore.getState().categories).not.toContain('electronica')
  })

  it('muestra el badge de filtros activos al seleccionar una categoría', async () => {
    renderSidebar()
    expect(screen.queryByText('1')).not.toBeInTheDocument()

    await userEvent.click(screen.getByLabelText(/Electrónica/i))
    expect(screen.getByText('1')).toBeInTheDocument()
  })

  it('muestra el botón "Limpiar" cuando hay filtros activos', async () => {
    renderSidebar()
    expect(screen.queryByRole('button', { name: /limpiar/i })).not.toBeInTheDocument()

    await userEvent.click(screen.getByLabelText(/Ropa/i))
    expect(screen.getByRole('button', { name: /limpiar/i })).toBeInTheDocument()
  })

  it('limpiar filtros resetea las categorías seleccionadas', async () => {
    renderSidebar()
    await userEvent.click(screen.getByLabelText(/Electrónica/i))
    expect(useFiltersStore.getState().categories).toHaveLength(1)

    await userEvent.click(screen.getByRole('button', { name: /limpiar/i }))
    expect(useFiltersStore.getState().categories).toHaveLength(0)
  })

  it('los botones de disponibilidad cambian el estado en el store', async () => {
    renderSidebar()
    const enStockBtn = screen.getByRole('button', { name: 'En stock' })
    await userEvent.click(enStockBtn)
    expect(useFiltersStore.getState().inventoryStatus).toBe('in_stock')
    expect(enStockBtn).toHaveAttribute('aria-pressed', 'true')
  })

  it('"Todos" es el estado inicial en disponibilidad', () => {
    renderSidebar()
    expect(screen.getByRole('button', { name: 'Todos' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('la búsqueda actualiza el store con debounce', async () => {
    renderSidebar()
    const input = screen.getByPlaceholderText(/buscar productos/i)
    await userEvent.type(input, 'laptop')
    await waitFor(() => {
      expect(useFiltersStore.getState().search).toBe('laptop')
    }, { timeout: 500 })
  })

  it('el select de ordenar actualiza el store', async () => {
    renderSidebar()
    const select = screen.getByRole('combobox', { name: /ordenar por/i })
    await userEvent.selectOptions(select, 'price_asc')
    expect(useFiltersStore.getState().sortBy).toBe('price_asc')
  })
})
