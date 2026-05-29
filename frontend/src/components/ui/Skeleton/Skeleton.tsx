import { cn } from '@/utils/cn'

interface SkeletonProps {
  className?: string
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      role="status"
      aria-label="Cargando..."
      className={cn('skeleton', className)}
    />
  )
}

export function SkeletonProductCard() {
  return (
    <div role="status" aria-label="Cargando producto..." className="flex flex-col gap-3">
      {/* Image */}
      <Skeleton className="w-full aspect-square rounded-card" />
      {/* Badge placeholder */}
      <div className="flex justify-between items-start px-0.5">
        <div className="flex flex-col gap-2 flex-1">
          <Skeleton className="h-4 w-3/4 rounded" />
          <Skeleton className="h-3 w-1/2 rounded" />
        </div>
        <Skeleton className="h-5 w-14 rounded-full" />
      </div>
      {/* Price & rating */}
      <div className="flex items-center justify-between px-0.5">
        <Skeleton className="h-5 w-24 rounded" />
        <Skeleton className="h-4 w-16 rounded" />
      </div>
      {/* CTA */}
      <Skeleton className="h-10 w-full rounded-lg" />
    </div>
  )
}

export function SkeletonProductDetail() {
  return (
    <div role="status" aria-label="Cargando detalle..." className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <Skeleton className="w-full aspect-square rounded-card" />
      <div className="flex flex-col gap-4">
        <Skeleton className="h-8 w-3/4 rounded" />
        <Skeleton className="h-5 w-1/3 rounded" />
        <Skeleton className="h-4 w-full rounded" />
        <Skeleton className="h-4 w-5/6 rounded" />
        <Skeleton className="h-4 w-4/6 rounded" />
        <Skeleton className="h-12 w-full rounded-lg mt-4" />
      </div>
    </div>
  )
}
