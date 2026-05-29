import { useState, useEffect } from 'react'
import { categoriesApi } from '@/api/categories'
import type { Category } from '@/types/product'

interface UseCategoriesResult {
  categories: Category[]
  isLoading: boolean
  error: Error | null
}

export function useCategories(): UseCategoriesResult {
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    let cancelled = false

    setIsLoading(true)
    categoriesApi
      .getAll()
      .then((data) => {
        if (!cancelled) {
          setCategories(data)
          setError(null)
        }
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err)
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  return { categories, isLoading, error }
}
