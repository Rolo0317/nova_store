export interface Category {
  id: string
  name: string
  slug: string
  icon: string
  count: number
}

export const categories: Category[] = [
  { id: 'cat-1', name: 'Electrónica', slug: 'electronica', icon: '💻', count: 8 },
  { id: 'cat-2', name: 'Ropa', slug: 'ropa', icon: '👕', count: 7 },
  { id: 'cat-3', name: 'Hogar', slug: 'hogar', icon: '🏠', count: 6 },
  { id: 'cat-4', name: 'Deportes', slug: 'deportes', icon: '⚽', count: 5 },
  { id: 'cat-5', name: 'Libros', slug: 'libros', icon: '📚', count: 5 },
  { id: 'cat-6', name: 'Accesorios', slug: 'accesorios', icon: '👜', count: 5 },
]
