import { Select } from '@/components/ui'
import { useFiltersStore } from '@/store/filtersStore'
import type { SortOption } from '@/types/filters'

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'newest',    label: 'Más recientes' },
  { value: 'price_asc', label: 'Menor precio' },
  { value: 'price_desc', label: 'Mayor precio' },
  { value: 'rating',    label: 'Mejor valorados' },
  { value: 'name',      label: 'Nombre A–Z' },
]

export default function SortSelect() {
  const sortBy = useFiltersStore((s) => s.sortBy)
  const setSortBy = useFiltersStore((s) => s.setSortBy)

  return (
    <Select
      label="Ordenar por"
      value={sortBy}
      options={SORT_OPTIONS}
      onChange={(e) => setSortBy(e.target.value as SortOption)}
    />
  )
}
