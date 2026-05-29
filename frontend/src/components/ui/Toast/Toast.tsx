import { useUIStore } from '@/store/uiStore'

export default function Toast() {
  const toastMessage = useUIStore((s) => s.toastMessage)
  const hideToast    = useUIStore((s) => s.hideToast)

  if (!toastMessage) return null

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-fade-in"
    >
      <div className="flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-sm font-medium max-w-xs">
        <span className="text-emerald-400 dark:text-emerald-600 text-base" aria-hidden="true">✓</span>
        <span className="flex-1">{toastMessage}</span>
        <button
          type="button"
          aria-label="Cerrar notificación"
          onClick={hideToast}
          className="text-slate-400 dark:text-slate-500 hover:text-white dark:hover:text-slate-900 transition-colors flex-shrink-0"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  )
}
