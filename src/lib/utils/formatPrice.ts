const PRICE_FORMAT = new Intl.NumberFormat('en-LK', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
})

export function formatPrice(cents: number | null): string {
  return cents === null ? 'No price' : `LKR ${PRICE_FORMAT.format(cents / 100)}`
}
