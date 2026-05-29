import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import ProductCard from './ProductCard'
import type { Product } from '@/types/product'

const mockNavigate = vi.fn()
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom')
  return { ...actual, useNavigate: () => mockNavigate }
})

const baseProduct: Product = {
  id: 'prod-1',
  name: 'Auriculares Sony WH-1000XM5',
  slug: 'auriculares-sony-wh-1000xm5',
  description: 'Auriculares con cancelación de ruido',
  longDescription: 'Descripción larga del producto.',
  price: 1299000,
  category: 'Electrónica',
  images: ['https://picsum.photos/400/400?random=1'],
  rating: { average: 4.7, count: 238 },
  inventory: { status: 'in_stock', quantity: 15 },
  variants: [],
  tags: ['auriculares'],
  relatedIds: [],
  createdAt: '2026-01-01T00:00:00.000Z',
}

function renderCard(product: Partial<Product> = {}, onAddToCart?: (p: Product) => void) {
  const merged = { ...baseProduct, ...product } as Product
  return render(
    <MemoryRouter>
      <ProductCard product={merged} onAddToCart={onAddToCart} />
    </MemoryRouter>,
  )
}

describe('ProductCard', () => {
  it('renderiza el nombre y el precio del producto', () => {
    renderCard()
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Auriculares Sony WH-1000XM5')
    expect(screen.getByText(/\$\s*1\.299\.000/i)).toBeInTheDocument()
  })

  it('renderiza el rating con el conteo correcto', () => {
    renderCard()
    expect(screen.getByRole('img', { name: /4\.7 de 5 estrellas/i })).toBeInTheDocument()
  })

  it('muestra ProductBadge cuando el producto tiene badge', () => {
    renderCard({ badge: 'sale' })
    expect(screen.getByText('Oferta')).toBeInTheDocument()
  })

  it('no muestra badge cuando el producto no lo tiene', () => {
    renderCard({ badge: undefined })
    expect(screen.queryByText('Oferta')).not.toBeInTheDocument()
    expect(screen.queryByText('Nuevo')).not.toBeInTheDocument()
  })

  it('muestra InventoryBadge "En stock" para in_stock', () => {
    renderCard({ inventory: { status: 'in_stock', quantity: 10 } })
    expect(screen.getByText('En stock')).toBeInTheDocument()
  })

  it('muestra InventoryBadge con cantidad para low_stock', () => {
    renderCard({ inventory: { status: 'low_stock', quantity: 3 } })
    expect(screen.getByText('Quedan 3')).toBeInTheDocument()
  })

  it('muestra InventoryBadge "Agotado" para out_of_stock', () => {
    renderCard({ inventory: { status: 'out_of_stock', quantity: 0 } })
    // "Agotado" aparece en el badge (span) y en el botón; verificamos que al menos uno existe
    const matches = screen.getAllByText('Agotado')
    expect(matches.length).toBeGreaterThanOrEqual(1)
    expect(matches[0]).toBeInTheDocument()
  })

  it('deshabilita el botón cuando el producto está agotado', () => {
    renderCard({ inventory: { status: 'out_of_stock', quantity: 0 } })
    expect(screen.getByRole('button', { name: /agotado/i })).toBeDisabled()
  })

  it('habilita el botón cuando el producto tiene stock', () => {
    renderCard()
    expect(screen.getByRole('button', { name: /añadir/i })).not.toBeDisabled()
  })

  it('llama a onAddToCart al clicar el botón', async () => {
    const onAddToCart = vi.fn()
    renderCard({}, onAddToCart)
    await userEvent.click(screen.getByRole('button', { name: /añadir/i }))
    expect(onAddToCart).toHaveBeenCalledTimes(1)
    expect(onAddToCart).toHaveBeenCalledWith(expect.objectContaining({ id: 'prod-1' }))
  })

  it('no llama a onAddToCart cuando el producto está agotado', async () => {
    const onAddToCart = vi.fn()
    renderCard({ inventory: { status: 'out_of_stock', quantity: 0 } }, onAddToCart)
    await userEvent.click(screen.getByRole('button', { name: /agotado/i }))
    expect(onAddToCart).not.toHaveBeenCalled()
  })

  it('navega a /products/:slug al clicar la tarjeta', async () => {
    mockNavigate.mockClear()
    renderCard()
    await userEvent.click(screen.getByRole('article'))
    expect(mockNavigate).toHaveBeenCalledWith('/products/auriculares-sony-wh-1000xm5')
  })

  it('no navega si se clica solo el botón de carrito', async () => {
    mockNavigate.mockClear()
    renderCard()
    await userEvent.click(screen.getByRole('button', { name: /añadir/i }))
    expect(mockNavigate).not.toHaveBeenCalled()
  })

  it('muestra precio tachado y badge de descuento cuando hay originalPrice', () => {
    renderCard({ originalPrice: 1599000 })
    expect(screen.getByText(/\$\s*1\.599\.000/i)).toBeInTheDocument()
    expect(screen.getByText(/-\d+%/)).toBeInTheDocument()
  })
})
