import { Router, Request, Response } from 'express'
import { products, type Product } from '../data/products.js'

const router = Router()

router.get('/', (req: Request, res: Response) => {
  const {
    search,
    category,
    minPrice,
    maxPrice,
    status,
    sort = 'newest',
    page = '1',
    limit = '12',
  } = req.query as Record<string, string>

  let filtered: Product[] = [...products]

  if (search) {
    const q = search.toLowerCase()
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)),
    )
  }

  if (category) {
    filtered = filtered.filter((p) => p.category === category)
  }

  if (minPrice) {
    filtered = filtered.filter((p) => p.price >= Number(minPrice))
  }

  if (maxPrice) {
    filtered = filtered.filter((p) => p.price <= Number(maxPrice))
  }

  if (status && status !== 'all') {
    filtered = filtered.filter((p) => p.inventory.status === status)
  }

  switch (sort) {
    case 'price_asc':
      filtered.sort((a, b) => a.price - b.price)
      break
    case 'price_desc':
      filtered.sort((a, b) => b.price - a.price)
      break
    case 'rating':
      filtered.sort((a, b) => b.rating.average - a.rating.average)
      break
    case 'name':
      filtered.sort((a, b) => a.name.localeCompare(b.name))
      break
    case 'newest':
    default:
      filtered.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
  }

  const total = filtered.length
  const pageNum = Math.max(1, Number(page))
  const limitNum = Math.min(50, Math.max(1, Number(limit)))
  const totalPages = Math.ceil(total / limitNum)
  const offset = (pageNum - 1) * limitNum
  const data = filtered.slice(offset, offset + limitNum)

  res.json({ data, total, page: pageNum, limit: limitNum, totalPages })
})

router.get('/slug/:slug', (req: Request, res: Response) => {
  const product = products.find((p) => p.slug === req.params.slug)
  if (!product) {
    res.status(404).json({ error: 'Product not found' })
    return
  }
  res.json(product)
})

router.get('/:id/related', (req: Request, res: Response) => {
  const product = products.find((p) => p.id === req.params.id)
  if (!product) {
    res.status(404).json({ error: 'Product not found' })
    return
  }
  const related = products.filter((p) => product.relatedIds.includes(p.id)).slice(0, 4)
  res.json(related)
})

router.get('/:id', (req: Request, res: Response) => {
  const product = products.find((p) => p.id === req.params.id)
  if (!product) {
    res.status(404).json({ error: 'Product not found' })
    return
  }
  res.json(product)
})

export default router
