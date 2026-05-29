import { cn } from '@/utils/cn'

interface RatingStarsProps {
  average: number
  count?: number
  size?: 'sm' | 'md' | 'lg'
  showCount?: boolean
  className?: string
}

const sizeClasses = {
  sm: 'w-3 h-3',
  md: 'w-4 h-4',
  lg: 'w-5 h-5',
}

const textSizeClasses = {
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base',
}

export default function RatingStars({
  average,
  count,
  size = 'md',
  showCount = true,
  className,
}: RatingStarsProps) {
  const rounded = Math.round(average * 2) / 2 // round to nearest 0.5

  return (
    <div
      className={cn('flex items-center gap-1', className)}
      role="img"
      aria-label={`${average.toFixed(1)} de 5 estrellas${count !== undefined ? `, ${count} reseñas` : ''}`}
    >
      <div className="flex items-center gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => {
          const starValue = i + 1
          const fill =
            rounded >= starValue ? 'full' : rounded >= starValue - 0.5 ? 'half' : 'empty'
          return <Star key={i} fill={fill} className={sizeClasses[size]} />
        })}
      </div>

      <span className={cn('text-slate-500 dark:text-slate-400', textSizeClasses[size])}>
        {average.toFixed(1)}
      </span>

      {showCount && count !== undefined && (
        <span className={cn('text-slate-400 dark:text-slate-500', textSizeClasses[size])}>
          ({count.toLocaleString('es-CO')})
        </span>
      )}
    </div>
  )
}

function Star({ fill, className }: { fill: 'full' | 'half' | 'empty'; className?: string }) {
  if (fill === 'full') {
    return (
      <svg className={cn('text-amber-400', className)} viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    )
  }

  if (fill === 'half') {
    return (
      <svg className={cn(className)} viewBox="0 0 20 20">
        <defs>
          <linearGradient id="half-fill">
            <stop offset="50%" stopColor="#fbbf24" />
            <stop offset="50%" stopColor="#cbd5e1" />
          </linearGradient>
        </defs>
        <path
          fill="url(#half-fill)"
          d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
        />
      </svg>
    )
  }

  return (
    <svg className={cn('text-slate-300 dark:text-slate-600', className)} viewBox="0 0 20 20" fill="currentColor">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  )
}
