import { useEffect, useState } from 'react'
import { Input } from '@/components/ui'
import { useFiltersStore } from '@/store/filtersStore'
import { useDebounce } from '@/hooks/useDebounce'

export default function SearchBar() {
  const storeSearch = useFiltersStore((s) => s.search)
  const setSearch = useFiltersStore((s) => s.setSearch)

  const [localValue, setLocalValue] = useState(storeSearch)
  const debounced = useDebounce(localValue, 300)

  useEffect(() => {
    setSearch(debounced)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced])

  // Keep in sync when store is reset from outside
  useEffect(() => {
    setLocalValue(storeSearch)
  }, [storeSearch])

  return (
    <Input
      aria-label="Buscar productos"
      placeholder="Buscar productos..."
      value={localValue}
      onChange={(e) => setLocalValue(e.target.value)}
      iconLeft={
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
        </svg>
      }
      iconRight={
        localValue ? (
          <button
            type="button"
            aria-label="Limpiar búsqueda"
            onClick={() => setLocalValue('')}
            className="pointer-events-auto text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        ) : undefined
      }
    />
  )
}
