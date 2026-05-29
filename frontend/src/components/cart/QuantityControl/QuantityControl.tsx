import { cn } from '@/utils/cn'

interface QuantityControlProps {
  quantity: number
  min?: number
  max?: number
  onIncrease: () => void
  onDecrease: () => void
  size?: 'sm' | 'md'
}

export default function QuantityControl({
  quantity,
  min = 1,
  max = 99,
  onIncrease,
  onDecrease,
  size = 'md',
}: QuantityControlProps) {
  const btnClass = cn(
    'flex items-center justify-center rounded-lg border transition-colors',
    'text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-600',
    'hover:border-primary-400 hover:text-primary-600 dark:hover:text-primary-400',
    'disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-slate-300 disabled:hover:text-slate-600',
    size === 'sm' ? 'w-7 h-7 text-base' : 'w-8 h-8 text-lg',
  )

  return (
    <div className="flex items-center gap-2" role="group" aria-label="Cantidad">
      <button
        type="button"
        aria-label="Reducir cantidad"
        disabled={quantity <= min}
        onClick={onDecrease}
        className={btnClass}
      >
        −
      </button>

      <span
        aria-live="polite"
        aria-atomic="true"
        aria-label={`Cantidad: ${quantity}`}
        className={cn(
          'tabular-nums font-semibold text-slate-900 dark:text-white text-center select-none',
          size === 'sm' ? 'w-6 text-sm' : 'w-8 text-base',
        )}
      >
        {quantity}
      </span>

      <button
        type="button"
        aria-label="Aumentar cantidad"
        disabled={quantity >= max}
        onClick={onIncrease}
        className={btnClass}
      >
        +
      </button>
    </div>
  )
}
