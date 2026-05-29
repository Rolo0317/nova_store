import { useState } from 'react'
import { cn } from '@/utils/cn'

interface ProductGalleryProps {
  images: string[]
  productName: string
}

export default function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [mainError, setMainError] = useState(false)
  const [thumbErrors, setThumbErrors] = useState<Record<number, boolean>>({})

  const handleThumbError = (i: number) =>
    setThumbErrors((prev) => ({ ...prev, [i]: true }))

  const safeImages = images.length > 0 ? images : ['']

  return (
    <div className="flex flex-col gap-3">
      {/* Main image */}
      <div className="relative aspect-square rounded-card overflow-hidden bg-slate-100 dark:bg-slate-800">
        {mainError ? (
          <ImagePlaceholder />
        ) : (
          <img
            key={safeImages[activeIndex]}
            src={safeImages[activeIndex]}
            alt={`${productName} — imagen ${activeIndex + 1}`}
            width={600}
            height={600}
            decoding="async"
            className="w-full h-full object-cover animate-fade-in"
            onError={() => setMainError(true)}
          />
        )}
      </div>

      {/* Thumbnails — only show if more than one image */}
      {safeImages.length > 1 && (
        <div
          role="tablist"
          aria-label="Imágenes del producto"
          className="flex gap-2 overflow-x-auto pb-1 thin-scrollbar"
        >
          {safeImages.map((src, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === activeIndex}
              aria-label={`Ver imagen ${i + 1}`}
              onClick={() => {
                setActiveIndex(i)
                setMainError(false)
              }}
              className={cn(
                'flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all',
                i === activeIndex
                  ? 'border-primary-500 opacity-100'
                  : 'border-transparent opacity-60 hover:opacity-90',
              )}
            >
              {thumbErrors[i] ? (
                <div className="w-full h-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
                  <span className="text-slate-400 text-xs">?</span>
                </div>
              ) : (
                <img
                  src={src}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  width={64}
                  height={64}
                  decoding="async"
                  className="w-full h-full object-cover"
                  onError={() => handleThumbError(i)}
                />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function ImagePlaceholder() {
  return (
    <div className="w-full h-full flex items-center justify-center text-slate-300 dark:text-slate-600">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1}
        stroke="currentColor"
        className="w-20 h-20"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
        />
      </svg>
    </div>
  )
}
