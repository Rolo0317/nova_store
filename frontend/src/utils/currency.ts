const formatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
})

export function formatPrice(amount: number): string {
  return formatter.format(amount)
}

export function discountPercent(original: number, current: number): number {
  return Math.round(((original - current) / original) * 100)
}
