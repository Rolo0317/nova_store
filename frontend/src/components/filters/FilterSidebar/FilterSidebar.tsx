import { useFiltersStore } from '@/store/filtersStore'
import { Button } from '@/components/ui'
import SearchBar from '@/components/filters/SearchBar/SearchBar'
import CategoryFilter from '@/components/filters/CategoryFilter/CategoryFilter'
import PriceRangeFilter from '@/components/filters/PriceRangeFilter/PriceRangeFilter'
import SortSelect from '@/components/filters/SortSelect/SortSelect'
import InventoryFilter from '@/components/filters/InventoryFilter/InventoryFilter'

function useActiveFilterCount() {
  const { search, categories, priceRange, inventoryStatus, sortBy } = useFiltersStore()
  let count = 0
  if (search) count++
  if (categories.length > 0) count++
  if (priceRange[0] > 0 || priceRange[1] < 4_000_000) count++
  if (inventoryStatus !== 'all') count++
  if (sortBy !== 'newest') count++
  return count
}

interface FilterSectionProps {
  title: string
  children: React.ReactNode
}

function FilterSection({ title, children }: FilterSectionProps) {
  return (
    <section className="flex flex-col gap-3">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        {title}
      </h3>
      {children}
    </section>
  )
}

export default function FilterSidebar() {
  const resetFilters = useFiltersStore((s) => s.resetFilters)
  const activeCount = useActiveFilterCount()

  return (
    <aside
      aria-label="Filtros de búsqueda"
      className="flex flex-col gap-6 w-full"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
          Filtros
          {activeCount > 0 && (
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary-500 text-white text-[10px] font-bold">
              {activeCount}
            </span>
          )}
        </h2>
        {activeCount > 0 && (
          <Button variant="ghost" size="sm" onClick={resetFilters}>
            Limpiar
          </Button>
        )}
      </div>

      {/* Búsqueda */}
      <FilterSection title="Búsqueda">
        <SearchBar />
      </FilterSection>

      {/* Ordenar */}
      <FilterSection title="Ordenar por">
        <SortSelect />
      </FilterSection>

      <hr className="border-slate-200 dark:border-slate-800" />

      {/* Categorías */}
      <FilterSection title="Categoría">
        <CategoryFilter />
      </FilterSection>

      <hr className="border-slate-200 dark:border-slate-800" />

      {/* Precio */}
      <FilterSection title="Precio">
        <PriceRangeFilter />
      </FilterSection>

      <hr className="border-slate-200 dark:border-slate-800" />

      {/* Disponibilidad */}
      <FilterSection title="Disponibilidad">
        <InventoryFilter />
      </FilterSection>
    </aside>
  )
}
