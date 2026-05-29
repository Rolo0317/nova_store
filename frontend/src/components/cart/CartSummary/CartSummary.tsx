import { Button } from '@/components/ui'
import { formatPrice } from '@/utils/currency'

const FREE_SHIPPING_THRESHOLD = 500_000

interface CartSummaryProps {
  subtotal: number
  onClose: () => void
}

export default function CartSummary({ subtotal, onClose }: CartSummaryProps) {
  const shippingFree = subtotal >= FREE_SHIPPING_THRESHOLD
  const missingForFree = FREE_SHIPPING_THRESHOLD - subtotal
  const total = subtotal // shipping is free or TBD at checkout

  return (
    <div className="flex flex-col gap-4 p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      {/* Free shipping progress */}
      {!shippingFree && subtotal > 0 && (
        <div className="flex flex-col gap-1.5">
          <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
            Te faltan{' '}
            <span className="font-semibold text-primary-600 dark:text-primary-400">
              {formatPrice(missingForFree)}
            </span>{' '}
            para envío gratis
          </p>
          <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
            <div
              className="h-full rounded-full bg-primary-500 transition-all duration-500"
              style={{ width: `${Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100)}%` }}
            />
          </div>
        </div>
      )}

      {shippingFree && (
        <p className="text-xs text-center text-emerald-600 dark:text-emerald-400 font-medium flex items-center justify-center gap-1.5">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
          Envío gratis aplicado
        </p>
      )}

      {/* Totals */}
      <div className="flex flex-col gap-2 text-sm">
        <div className="flex justify-between text-slate-600 dark:text-slate-400">
          <span>Subtotal</span>
          <span className="font-mono">{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between text-slate-600 dark:text-slate-400">
          <span>Envío</span>
          <span className={shippingFree ? 'text-emerald-600 dark:text-emerald-400 font-medium' : 'font-mono'}>
            {shippingFree ? 'Gratis' : 'Calcular al finalizar'}
          </span>
        </div>
        <div className="flex justify-between font-bold text-slate-900 dark:text-white text-base border-t border-slate-200 dark:border-slate-700 pt-2 mt-1">
          <span>Total</span>
          <span className="font-mono">{formatPrice(total)}</span>
        </div>
      </div>

      {/* CTA */}
      <Button variant="primary" size="lg" fullWidth onClick={onClose}>
        Ir al checkout
      </Button>

      <button
        type="button"
        onClick={onClose}
        className="text-xs text-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
      >
        Seguir comprando
      </button>

      {/* Trust badges */}
      <div className="flex items-center justify-center gap-4 pt-1 border-t border-slate-100 dark:border-slate-800">
        {[
          { icon: '🔒', label: 'Pago seguro' },
          { icon: '✅', label: 'Garantía oficial' },
          { icon: '↩️', label: 'Devolución fácil' },
        ].map(({ icon, label }) => (
          <div key={label} className="flex flex-col items-center gap-0.5">
            <span className="text-base" role="img" aria-hidden="true">{icon}</span>
            <span className="text-[9px] text-slate-400 dark:text-slate-500 font-medium text-center leading-tight">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
