import { useFiltersStore } from '@/store/filtersStore'
import { useCategories } from '@/hooks/useCategories'
import { cn } from '@/utils/cn'

export default function CategoryFilter() {
  const { categories, isLoading } = useCategories()
  const selectedCategories = useFiltersStore((s) => s.categories)
  const toggleCategory = useFiltersStore((s) => s.toggleCategory)

  if (isLoading) {
    return (
      <div className="flex flex-col gap-2">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="skeleton h-5 w-3/4 rounded" />
        ))}
      </div>
    )
  }

  return (
    <fieldset>
      <legend className="sr-only">Categorías</legend>
      <ul className="flex flex-col gap-1.5" role="list">
        {categories.map((cat) => {
          const isSelected = selectedCategories.includes(cat.slug)
          return (
            <li key={cat.id}>
              <label className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => toggleCategory(cat.slug)}
                  className="w-4 h-4 rounded border-slate-300 text-primary-500 focus:ring-primary-500 dark:border-slate-600 dark:bg-slate-800 cursor-pointer"
                  aria-label={`${cat.name} (${cat.count})`}
                />
                <span className="flex items-center gap-1.5 text-sm text-slate-700 dark:text-slate-300 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors select-none">
                  <span aria-hidden="true">{cat.icon}</span>
                  {cat.name}
                </span>
                <span className={cn(
                  'ml-auto text-xs tabular-nums',
                  isSelected
                    ? 'text-primary-500 font-semibold'
                    : 'text-slate-400 dark:text-slate-500',
                )}>
                  {cat.count}
                </span>
              </label>
            </li>
          )
        })}
      </ul>
    </fieldset>
  )
}
