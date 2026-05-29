import { cn } from '@/utils/cn'
import type { ProductVariant } from '@/types/product'

interface VariantSelectorProps {
  variants: ProductVariant[]
  selected: Record<string, string>
  onChange: (type: string, value: string) => void
}

export default function VariantSelector({ variants, selected, onChange }: VariantSelectorProps) {
  if (variants.length === 0) return null

  return (
    <div className="flex flex-col gap-5">
      {variants.map((variant) => (
        <div key={variant.type} className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {variant.label}
            </span>
            {selected[variant.type] && (
              <span className="text-sm text-slate-500 dark:text-slate-400">
                — {variant.options.find((o) => o.value === selected[variant.type])?.label}
              </span>
            )}
          </div>

          <div
            role="group"
            aria-label={`Seleccionar ${variant.label}`}
            className="flex flex-wrap gap-2"
          >
            {variant.options.map((opt) => {
              const isSelected = selected[variant.type] === opt.value
              const isColor = variant.type === 'color'

              return (
                <button
                  key={opt.value}
                  type="button"
                  disabled={!opt.available}
                  aria-pressed={isSelected}
                  aria-label={`${variant.label}: ${opt.label}${!opt.available ? ' (agotado)' : ''}`}
                  onClick={() => opt.available && onChange(variant.type, opt.value)}
                  className={cn(
                    'relative transition-all focus-visible:outline-2 focus-visible:outline-primary-500',
                    isColor
                      ? cn(
                          'w-8 h-8 rounded-full border-2 shadow-sm',
                          isSelected
                            ? 'border-primary-500 scale-110'
                            : 'border-slate-200 dark:border-slate-600 hover:border-slate-400',
                          !opt.available && 'opacity-40 cursor-not-allowed',
                        )
                      : cn(
                          'px-3 py-1.5 rounded-lg border text-sm font-medium',
                          isSelected
                            ? 'border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-950 dark:text-primary-300'
                            : 'border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-slate-400',
                          !opt.available &&
                            'opacity-40 cursor-not-allowed line-through',
                        ),
                  )}
                  style={isColor ? { backgroundColor: opt.value } : undefined}
                >
                  {!isColor && opt.label}
                  {/* Unavailable slash for color swatches */}
                  {isColor && !opt.available && (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <svg viewBox="0 0 24 24" className="w-5 h-5 text-slate-500" aria-hidden="true">
                        <line x1="4" y1="4" x2="20" y2="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
