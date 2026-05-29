import { cn } from '@/utils/cn'
import type { ProductBadge, InventoryStatus } from '@/types/product'

// ── Product promotional badge ────────────────────────────────────────────────

interface ProductBadgeProps {
  badge: ProductBadge
  className?: string
}

const productBadgeConfig: Record<ProductBadge, { label: string; className: string }> = {
  new:     { label: 'Nuevo',    className: 'bg-primary-500 text-white' },
  sale:    { label: 'Oferta',   className: 'bg-accent-400 text-white' },
  hot:     { label: 'Hot',       className: 'bg-amber-500 text-white' },
  limited: { label: 'Limitado', className: 'bg-violet-600 text-white' },
}

export function ProductBadge({ badge, className }: ProductBadgeProps) {
  const config = productBadgeConfig[badge]
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold tracking-wide',
        config.className,
        className,
      )}
    >
      {config.label}
    </span>
  )
}

// ── Inventory status badge ────────────────────────────────────────────────────

interface InventoryBadgeProps {
  status: InventoryStatus
  quantity?: number
  className?: string
}

const inventoryConfig: Record<InventoryStatus, { label: (qty?: number) => string; className: string }> = {
  in_stock:     { label: () => 'En stock',      className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' },
  low_stock:    { label: (qty) => qty !== undefined ? `Quedan ${qty}` : 'Stock bajo', className: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
  out_of_stock: { label: () => 'Agotado',       className: 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' },
}

export function InventoryBadge({ status, quantity, className }: InventoryBadgeProps) {
  const config = inventoryConfig[status]
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        config.className,
        className,
      )}
    >
      {config.label(quantity)}
    </span>
  )
}
