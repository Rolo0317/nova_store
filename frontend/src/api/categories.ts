import { apiClient } from './client'
import type { Category } from '@/types/product'

export const categoriesApi = {
  getAll: () => apiClient.get<Category[]>('/api/categories'),
}
