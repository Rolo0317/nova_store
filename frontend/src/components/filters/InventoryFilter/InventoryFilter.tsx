import { useFiltersStore } from '@/store/filtersStore'
import { cn } from '@/utils/cn'
import type { InventoryStatus } from '@/types/product'

const OPTIONS: { value: InventoryStatus | 'all'; label: string }[] = [
  { value: 'all',           label: 'Todos' },
  { value: 'in_stock',      label: 'En stock' },
  { value: 'low_stock',     label: 'Poco stock' },
  { value: 'out_of_stock',  label: 'Agotado' },
]

export default function InventoryFilter() {
  const inventoryStatus = useFiltersStore((s) => s.inventoryStatus)
  const setInventoryStatus = useFiltersStore((s) => s.setInventoryStatus)

  return (
    <div role="group" aria-label="Filtrar por disponibilidad" className="flex flex-wrap gap-2">
      {OPTIONS.map((opt) => {
        const isActive = inventoryStatus === opt.value
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => setInventoryStatus(opt.value)}
            aria-pressed={isActive}
            className={cn(
              'px-3 py-1.5 rounded-full text-xs font-medium transition-colors border',
              isActive
                ? 'bg-primary-500 text-white border-primary-500'
                : 'bg-transparent text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-600 hover:border-primary-400 hover:text-primary-600 dark:hover:text-primary-400',
            )}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}
