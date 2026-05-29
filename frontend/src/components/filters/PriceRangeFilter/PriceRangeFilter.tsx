import { useEffect, useState } from 'react'
import { useFiltersStore } from '@/store/filtersStore'
import { formatPrice } from '@/utils/currency'

const MIN = 0
const MAX = 4_000_000
const STEP = 50_000

export default function PriceRangeFilter() {
  const storePriceRange = useFiltersStore((s) => s.priceRange)
  const setPriceRange = useFiltersStore((s) => s.setPriceRange)

  const [local, setLocal] = useState<[number, number]>(storePriceRange)

  // Sync when store is reset from outside
  useEffect(() => {
    setLocal(storePriceRange)
  }, [storePriceRange])

  const handleMin = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Math.min(Number(e.target.value), local[1] - STEP)
    setLocal([val, local[1]])
    setPriceRange([val, local[1]])
  }

  const handleMax = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Math.max(Number(e.target.value), local[0] + STEP)
    setLocal([local[0], val])
    setPriceRange([local[0], val])
  }

  const minPercent = ((local[0] - MIN) / (MAX - MIN)) * 100
  const maxPercent = ((local[1] - MIN) / (MAX - MIN)) * 100

  return (
    <div className="flex flex-col gap-4">
      {/* Price labels */}
      <div className="flex justify-between text-xs font-mono text-slate-600 dark:text-slate-400">
        <span>{formatPrice(local[0])}</span>
        <span>{formatPrice(local[1])}</span>
      </div>

      {/* Dual range slider */}
      <div className="relative h-5 flex items-center">
        {/* Track background */}
        <div className="absolute w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-700" />

        {/* Active track */}
        <div
          className="absolute h-1.5 rounded-full bg-primary-500"
          style={{ left: `${minPercent}%`, right: `${100 - maxPercent}%` }}
        />

        {/* Min thumb */}
        <input
          type="range"
          min={MIN}
          max={MAX}
          step={STEP}
          value={local[0]}
          onChange={handleMin}
          aria-label="Precio mínimo"
          aria-valuetext={formatPrice(local[0])}
          className="absolute w-full h-1.5 appearance-none bg-transparent cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-primary-500 [&::-webkit-slider-thumb]:shadow-sm [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-primary-500"
        />

        {/* Max thumb */}
        <input
          type="range"
          min={MIN}
          max={MAX}
          step={STEP}
          value={local[1]}
          onChange={handleMax}
          aria-label="Precio máximo"
          aria-valuetext={formatPrice(local[1])}
          className="absolute w-full h-1.5 appearance-none bg-transparent cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-primary-500 [&::-webkit-slider-thumb]:shadow-sm [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-primary-500"
        />
      </div>

      {/* Axis labels */}
      <div className="flex justify-between text-[10px] text-slate-400 dark:text-slate-600">
        <span>{formatPrice(MIN)}</span>
        <span>{formatPrice(MAX)}</span>
      </div>
    </div>
  )
}
